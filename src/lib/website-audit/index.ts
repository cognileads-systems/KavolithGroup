import { inspectHtmlEvidence } from "./html-inspector";
import { buildWebsiteAuditReport } from "./scorer";
import { normalizeAndValidateUrl, safeFetchHtmlDocument } from "./security";
import type { WebsiteAuditReport } from "./types";

export { AuditRequestSchema, type WebsiteAuditReport } from "./types";
export { AuditSecurityError, extractClientKey, enforceAuditRateLimit } from "./security";

export async function runWebsiteAudit(
  rawUrl: string,
  options: { checkSampleLinks?: boolean; checkSeoDiscovery?: boolean } = {},
): Promise<WebsiteAuditReport> {
  const normalizedUrl = normalizeAndValidateUrl(rawUrl);
  const fetchResult = await safeFetchHtmlDocument(normalizedUrl);
  const { evidence, extraNotes } = await inspectHtmlEvidence(fetchResult, {
    checkSampleLinks: options.checkSampleLinks ?? true,
    checkSeoDiscovery: options.checkSeoDiscovery ?? true,
  });

  return buildWebsiteAuditReport({
    requestedUrl: rawUrl.trim(),
    fetchResult,
    evidence,
    extraNotes,
  });
}
