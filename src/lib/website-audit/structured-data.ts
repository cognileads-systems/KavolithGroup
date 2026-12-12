import type { AuditEvidence } from "./types";

const SUPPORTED_SCHEMA_TYPES = new Set([
  "Organization",
  "LocalBusiness",
  "Service",
  "Product",
  "FAQPage",
  "WebSite",
  "BreadcrumbList",
]);

const SINGLETON_SCHEMA_TYPES = new Set(["Organization", "LocalBusiness", "WebSite", "FAQPage"]);

function isNonEmpty(val: unknown): boolean {
  if (typeof val === "string") return val.trim().length > 0;
  if (Array.isArray(val)) return val.length > 0;
  if (val && typeof val === "object") return Object.keys(val as object).length > 0;
  return typeof val === "number" || typeof val === "boolean";
}

function asString(val: unknown): string | null {
  return typeof val === "string" && val.trim() ? val.trim() : null;
}

function validateSchemaEntity(
  type: string,
  entity: Record<string, unknown>,
  hasContext: boolean,
  auditedFinalUrl: string,
): {
  missingRecommended: string[];
  warnings: string[];
  inconsistencies: string[];
} {
  const missingRecommended: string[] = [];
  const warnings: string[] = [];
  const inconsistencies: string[] = [];

  let auditedOrigin: URL | null = null;
  try {
    auditedOrigin = new URL(auditedFinalUrl);
  } catch {
    /* ignore */
  }

  const urlVal = asString(entity.url);
  if (urlVal && auditedOrigin) {
    try {
      const entityUrl = new URL(urlVal, auditedOrigin);
      if (auditedOrigin.protocol === "https:" && entityUrl.protocol === "http:") {
        inconsistencies.push(`${type}.url uses insecure http:// (${urlVal}) on HTTPS page.`);
      }
      if (
        (type === "WebSite" || type === "BreadcrumbList") &&
        entityUrl.hostname.toLowerCase() !== auditedOrigin.hostname.toLowerCase()
      ) {
        inconsistencies.push(
          `${type}.url hostname (${entityUrl.hostname}) differs from audited host (${auditedOrigin.hostname}).`,
        );
      }
    } catch {
      inconsistencies.push(`${type}.url is not a valid URL (${urlVal}).`);
    }
  }

  switch (type) {
    case "Organization": {
      if (!isNonEmpty(entity.name)) missingRecommended.push("name");
      if (!isNonEmpty(entity.url)) missingRecommended.push("url");
      if (!isNonEmpty(entity.logo)) missingRecommended.push("logo");
      break;
    }
    case "LocalBusiness": {
      if (!isNonEmpty(entity.name)) missingRecommended.push("name");
      if (!isNonEmpty(entity.address)) missingRecommended.push("address");
      if (!isNonEmpty(entity.telephone) && !isNonEmpty(entity.url)) {
        missingRecommended.push("telephone/url");
      }
      break;
    }
    case "Service": {
      if (!isNonEmpty(entity.name)) missingRecommended.push("name");
      if (!isNonEmpty(entity.provider)) missingRecommended.push("provider");
      if (!isNonEmpty(entity.description)) missingRecommended.push("description");
      break;
    }
    case "Product": {
      if (!isNonEmpty(entity.name)) missingRecommended.push("name");
      if (!isNonEmpty(entity.image)) missingRecommended.push("image");
      if (!isNonEmpty(entity.offers)) missingRecommended.push("offers");
      break;
    }
    case "FAQPage": {
      const mainEntity = entity.mainEntity;
      if (!Array.isArray(mainEntity) || mainEntity.length === 0) {
        missingRecommended.push("mainEntity");
        inconsistencies.push("FAQPage has empty or missing mainEntity Question list.");
      } else {
        const badQuestions = mainEntity.filter((q) => {
          if (!q || typeof q !== "object") return true;
          const rec = q as Record<string, unknown>;
          return !isNonEmpty(rec.name) || !isNonEmpty(rec.acceptedAnswer);
        });
        if (badQuestions.length > 0) {
          inconsistencies.push(
            `FAQPage contains ${badQuestions.length} Question item(s) missing name or acceptedAnswer.`,
          );
        }
      }
      break;
    }
    case "WebSite": {
      if (!isNonEmpty(entity.name)) missingRecommended.push("name");
      if (!isNonEmpty(entity.url)) missingRecommended.push("url");
      break;
    }
    case "BreadcrumbList": {
      const items = entity.itemListElement;
      if (!Array.isArray(items) || items.length === 0) {
        missingRecommended.push("itemListElement");
        inconsistencies.push("BreadcrumbList has empty itemListElement array.");
      } else {
        const missingFields = items.filter((item) => {
          if (!item || typeof item !== "object") return true;
          const rec = item as Record<string, unknown>;
          return !isNonEmpty(rec.name) || !isNonEmpty(rec.position);
        });
        if (missingFields.length > 0) {
          inconsistencies.push(
            `BreadcrumbList contains ${missingFields.length} item(s) missing position or name.`,
          );
        }
      }
      break;
    }
  }

  if (!hasContext) {
    warnings.push("Missing @context (expected https://schema.org).");
  }

  return { missingRecommended, warnings, inconsistencies };
}

export function inspectStructuredData(
  rawJsonLdBlocks: string[],
  auditedFinalUrl: string,
): AuditEvidence["structuredData"] {
  const invalidBlocks: Array<{ index: number; error: string }> = [];
  const detectedTypeSet = new Set<string>();
  const supportedEntities: AuditEvidence["structuredData"]["supportedEntities"] = [];
  const inconsistencySet = new Set<string>();
  const duplicateEntitySet = new Set<string>();

  const seenIdTypePairs = new Set<string>();
  const seenSingletons = new Map<string, number>();
  let validJsonBlocks = 0;

  rawJsonLdBlocks.forEach((rawText, idx) => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      invalidBlocks.push({ index: idx + 1, error: "Empty JSON-LD script block." });
      return;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(trimmed);
      validJsonBlocks++;
    } catch (err) {
      invalidBlocks.push({
        index: idx + 1,
        error: err instanceof Error ? err.message : "Invalid JSON syntax.",
      });
      return;
    }

    const inspectNode = (node: unknown, inheritedContext: boolean) => {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) {
        for (const item of node) inspectNode(item, inheritedContext);
        return;
      }

      const record = node as Record<string, unknown>;
      const rawCtx = record["@context"];
      const hasValidCtx =
        inheritedContext ||
        (typeof rawCtx === "string" && rawCtx.toLowerCase().includes("schema.org")) ||
        (Array.isArray(rawCtx) &&
          rawCtx.some((c) => typeof c === "string" && c.toLowerCase().includes("schema.org")));

      if (!inheritedContext && rawCtx !== undefined && !hasValidCtx) {
        inconsistencySet.add(
          `Block #${idx + 1}: unexpected @context value (${String(rawCtx).slice(0, 80)}).`,
        );
      }

      const rawType = record["@type"];
      const nodeTypes: string[] = [];
      if (typeof rawType === "string" && rawType.trim()) {
        nodeTypes.push(rawType.trim());
      } else if (Array.isArray(rawType)) {
        for (const t of rawType) {
          if (typeof t === "string" && t.trim()) nodeTypes.push(t.trim());
        }
      }

      const entityId = asString(record["@id"]);
      for (const schemaType of nodeTypes) {
        detectedTypeSet.add(schemaType);

        if (entityId) {
          const idKey = `${schemaType}::${entityId}`;
          if (seenIdTypePairs.has(idKey)) {
            duplicateEntitySet.add(`Duplicate @id entity "${entityId}" (${schemaType})`);
          } else {
            seenIdTypePairs.add(idKey);
          }
        }

        if (SINGLETON_SCHEMA_TYPES.has(schemaType)) {
          const count = (seenSingletons.get(schemaType) ?? 0) + 1;
          seenSingletons.set(schemaType, count);
          if (count === 2) {
            duplicateEntitySet.add(
              `Multiple ${schemaType} entities declared across JSON-LD blocks`,
            );
          }
        }

        if (SUPPORTED_SCHEMA_TYPES.has(schemaType)) {
          const validation = validateSchemaEntity(schemaType, record, hasValidCtx, auditedFinalUrl);
          for (const inc of validation.inconsistencies) {
            inconsistencySet.add(inc);
          }
          supportedEntities.push({
            type: schemaType,
            id: entityId,
            hasContext: hasValidCtx,
            missingRecommended: validation.missingRecommended,
            warnings: validation.warnings,
          });
        }
      }

      // Traverse @graph or nested structured objects (provider/mainEntity/itemListElement handled or nested)
      if (Array.isArray(record["@graph"])) {
        inspectNode(record["@graph"], hasValidCtx);
      }
      for (const [k, v] of Object.entries(record)) {
        if (k === "@graph" || k === "@context") continue;
        if (v && typeof v === "object" && !Array.isArray(v)) {
          const nested = v as Record<string, unknown>;
          if ("@type" in nested) inspectNode(nested, hasValidCtx);
        }
      }
    };

    if (Array.isArray(parsed)) {
      inspectNode(parsed, false);
    } else if (parsed && typeof parsed === "object") {
      const rootObj = parsed as Record<string, unknown>;
      const rootCtx = rootObj["@context"];
      const rootHasCtx =
        (typeof rootCtx === "string" && rootCtx.toLowerCase().includes("schema.org")) ||
        (Array.isArray(rootCtx) &&
          rootCtx.some((c) => typeof c === "string" && c.toLowerCase().includes("schema.org")));
      if (!rootHasCtx && !rootObj["@context"]) {
        inconsistencySet.add(
          `JSON-LD block #${idx + 1} is missing top-level @context ("https://schema.org").`,
        );
      }
      inspectNode(rootObj, rootHasCtx);
    } else {
      invalidBlocks.push({ index: idx + 1, error: "JSON-LD root must be a JSON object or array." });
    }
  });

  return {
    totalBlocks: rawJsonLdBlocks.length,
    validJsonBlocks,
    invalidBlocks,
    detectedTypes: Array.from(detectedTypeSet).slice(0, 12),
    supportedEntities: supportedEntities.slice(0, 12),
    duplicateEntities: Array.from(duplicateEntitySet),
    inconsistencies: Array.from(inconsistencySet),
    richResultDisclaimer:
      "Structural JSON-LD parsing verifies syntax and recommended Schema.org fields only; it does not guarantee Google Search rich-result eligibility.",
  };
}
