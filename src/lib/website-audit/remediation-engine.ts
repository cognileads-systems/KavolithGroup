import type { AuditEvidence, AuditFinding, ManualGuidanceItem, RemediationItem } from "./types";

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildSecurityHeaderLines(missing: string[]): string[] {
  const lines: string[] = ["/*"];
  if (missing.includes("Strict-Transport-Security")) {
    lines.push("  Strict-Transport-Security: max-age=31536000; includeSubDomains");
  }
  if (missing.includes("X-Content-Type-Options")) {
    lines.push("  X-Content-Type-Options: nosniff");
  }
  if (missing.includes("X-Frame-Options")) {
    lines.push("  X-Frame-Options: SAMEORIGIN");
  }
  if (missing.includes("Referrer-Policy")) {
    lines.push("  Referrer-Policy: strict-origin-when-cross-origin");
  }
  if (missing.includes("Permissions-Policy")) {
    lines.push("  Permissions-Policy: camera=(), microphone=(), geolocation=()");
  }
  if (missing.includes("Content-Security-Policy")) {
    lines.push(
      "  Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; frame-ancestors 'self'",
    );
  }
  return lines;
}

function buildPlaceholderFieldValue(
  schemaType: string,
  field: string,
  hostname: string,
  origin: string,
): unknown {
  if (field === "logo") return `${origin}/<REPLACE_WITH_VERIFIED_LOGO_ASSET>.png`;
  if (field === "image") return `${origin}/<REPLACE_WITH_PRODUCT_IMAGE>.png`;
  if (field === "url" || field === "telephone/url") return `${origin}/`;
  if (field === "name") return `<REPLACE_WITH_${schemaType.toUpperCase()}_NAME>`;
  if (field === "description") return `<REPLACE_WITH_VERIFIED_${schemaType.toUpperCase()}_SUMMARY>`;
  if (field === "address") {
    return {
      "@type": "PostalAddress",
      streetAddress: "<REPLACE_WITH_STREET_ADDRESS>",
      addressLocality: "<REPLACE_WITH_CITY>",
      addressCountry: "<REPLACE_WITH_COUNTRY_CODE>",
    };
  }
  if (field === "provider") {
    return { "@type": "Organization", name: hostname, url: `${origin}/` };
  }
  if (field === "offers") {
    return {
      "@type": "Offer",
      price: "<REPLACE_WITH_PRICE>",
      priceCurrency: "<REPLACE_WITH_ISO_CURRENCY>",
      availability: "https://schema.org/InStock",
    };
  }
  if (field === "mainEntity") {
    return [
      {
        "@type": "Question",
        name: "<REPLACE_WITH_ACTUAL_PAGE_QUESTION>",
        acceptedAnswer: {
          "@type": "Answer",
          text: "<REPLACE_WITH_EXACT_VISIBLE_ANSWER_COPY>",
        },
      },
    ];
  }
  if (field === "itemListElement") {
    return [
      { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
      { "@type": "ListItem", position: 2, name: "<REPLACE_WITH_SECTION>", item: `${origin}/` },
    ];
  }
  return `<REPLACE_WITH_${field.toUpperCase()}>`;
}

function defaultLocationForCategory(category: AuditFinding["category"]): string {
  switch (category) {
    case "seo":
      return "HTML <head>, /robots.txt, /sitemap.xml, or edge routing config";
    case "performance":
      return "CDN / edge cache config, bundle splitting, and document response headers";
    case "accessibility":
      return "Semantic HTML templates, ARIA attributes, and form/media components";
    case "conversion":
      return "Landing page layout, CTA components, and lead capture modules";
    case "content":
      return "Page copy structure, SSR HTML rendering, and Schema.org JSON-LD";
  }
}

function defaultLimitationForCategory(category: AuditFinding["category"]): string {
  switch (category) {
    case "performance":
      return "Without PAGESPEED_API_KEY, single-fetch server timing reflects edge/origin cold-path latency rather than real-device Core Web Vitals.";
    case "seo":
      return "Single-page audit inspects only the target document plus up to 8 sampled same-origin links rather than a full multi-page site crawl.";
    case "accessibility":
      return "Static DOM checks verify semantic tags/labels without executing runtime keyboard focus traps or computed visual contrast.";
    case "conversion":
      return "Static HTML inspection may not detect conversion widgets mounted asynchronously after client-side JavaScript hydration.";
    case "content":
      return "Entity and AEO readiness checks verify machine-readable structure only and do not guarantee search rankings or AI citations.";
  }
}

export function buildRemediationAndGuidancePlan(params: {
  finalUrl: string;
  hostname: string;
  evidence: AuditEvidence;
  findings: AuditFinding[];
}): { remediations: RemediationItem[]; manualGuidance: ManualGuidanceItem[] } {
  const { finalUrl, hostname, evidence, findings } = params;
  const findingIds = new Set(findings.map((f) => f.id));
  const coveredFindingIds = new Set<string>();
  const origin = new URL(finalUrl).origin;
  const safeHost = escapeHtmlAttr(hostname);
  const safeUrl = escapeHtmlAttr(finalUrl);
  const safeTitle = escapeHtmlAttr(evidence.seo.title ?? `${hostname} — Solutions & Services`);
  const remediations: RemediationItem[] = [];

  // 1. Indexing Blocker (Critical robots.txt or noindex)
  if (
    findingIds.has("noindex-directive") ||
    findingIds.has("robots-blocks-all") ||
    findingIds.has("robots-blocks-path")
  ) {
    coveredFindingIds.add("noindex-directive");
    coveredFindingIds.add("robots-blocks-all");
    coveredFindingIds.add("robots-blocks-path");
    remediations.push({
      id: "rem-unblock-indexing",
      priority: "critical",
      category: "seo",
      finding: "Search crawlers are blocked via noindex or robots.txt Disallow",
      evidence: evidence.discovery.blocksEntireSite
        ? `${evidence.discovery.robotsUrl} contains Disallow: /`
        : `Robots directive: ${evidence.seo.metaRobots ?? evidence.seo.xRobotsTag ?? "Disallow rule"}`,
      recommendedCorrection:
        "Remove unintended `noindex` meta/headers and publish permissive `robots.txt` rules allowing public pages while excluding only internal endpoints.",
      copyPasteCode: `# public/robots.txt\nUser-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\n\nSitemap: ${new URL("/sitemap.xml", finalUrl).toString()}`,
      fileOrConfigLocation: "public/robots.txt & HTML <head> / origin response headers",
      riskAndCompatibilityNotes:
        "Verify private staging or authenticated portals remain protected by auth rather than relying solely on robots.txt exclusion.",
    });
  }

  // 2A. Conversion Pathway / Missing Hero CTA Remediation
  if (
    findingIds.has("no-conversion-path") ||
    evidence.conversionIntel.ctaPlacement.aboveFoldOrHeroCtaCount === 0
  ) {
    const isCritical = findingIds.has("no-conversion-path");
    coveredFindingIds.add("no-conversion-path");
    remediations.push({
      id: "rem-conversion-cta",
      priority: isCritical ? "critical" : "high",
      category: "conversion",
      finding: isCritical
        ? "No primary lead capture or contact pathway detected"
        : "No action-oriented primary CTA visible in header or opening hero section",
      evidence: `${evidence.conversionIntel.forms.formCount} forms · ${evidence.conversionIntel.ctaPlacement.aboveFoldOrHeroCtaCount} hero CTAs · ${evidence.conversionIntel.channels.whatsappLinksCount} WhatsApp · ${evidence.conversionIntel.channels.telLinksCount} tel: links`,
      recommendedCorrection:
        "Add a high-contrast primary consultation CTA above the fold paired with accessible direct phone/WhatsApp links.",
      copyPasteCode: `<section class="hero-cta-group">\n  <a href="/contact" class="btn-primary">Book a Strategy Consultation</a>\n  <!-- Replace placeholder phone & WhatsApp handle before publishing -->\n  <a href="tel:<REPLACE_WITH_BUSINESS_PHONE>" class="btn-secondary">Call Advisory Team</a>\n  <a href="https://wa.me/<REPLACE_WITH_WHATSAPP_NUMBER>" target="_blank" rel="noopener noreferrer" class="btn-secondary">Message on WhatsApp</a>\n</section>`,
      fileOrConfigLocation:
        "Primary landing page Hero section & global Header navigation component",
      riskAndCompatibilityNotes:
        "Replace placeholder phone/WhatsApp identifiers with verified business routing numbers before deploying.",
    });
  }

  // 2B. FIX 2: Missing Inline Form / Booking Scheduler Remediation (fires even when Hero CTAs/WhatsApp exist)
  if (
    findingIds.has("no-inline-form") ||
    (evidence.conversionIntel.forms.formCount === 0 &&
      !evidence.conversionIntel.channels.hasBookingScheduler)
  ) {
    coveredFindingIds.add("no-inline-form");
    remediations.push({
      id: "rem-inline-form",
      priority: "opportunity",
      category: "conversion",
      finding: "No inline lead capture form or booking scheduler on inspected page",
      evidence: `${evidence.conversionIntel.forms.formCount} inline <form> element(s) · ${evidence.conversionIntel.channels.bookingProviders.length} booking scheduler(s) · Hero CTAs present: ${evidence.conversionIntel.ctaPlacement.aboveFoldOrHeroCtaCount}`,
      recommendedCorrection:
        "Add a concise, accessible 4-field enquiry form directly below proof sections, or embed an optional Cal.com/Calendly scheduling trigger.",
      copyPasteCode: `<!-- 1) Accessible 4-field enquiry form (replace placeholder action endpoint) -->\n<form action="<REPLACE_WITH_YOUR_FORM_API_ENDPOINT>" method="POST" aria-label="Project enquiry form">\n  <div>\n    <label for="lead-name">Full Name</label>\n    <input id="lead-name" name="name" type="text" required />\n  </div>\n  <div>\n    <label for="lead-email">Work Email</label>\n    <input id="lead-email" name="email" type="email" required />\n  </div>\n  <div>\n    <label for="lead-company">Company</label>\n    <input id="lead-company" name="company" type="text" />\n  </div>\n  <div>\n    <label for="lead-scope">Project Scope</label>\n    <textarea id="lead-scope" name="message" rows="3" required></textarea>\n  </div>\n  <button type="submit">Request Strategy Review</button>\n</form>\n\n<!-- 2) Optional instant scheduler integration (replace placeholder Cal.com / Calendly handle) -->\n<!--\n<a href="https://cal.com/<REPLACE_WITH_CAL_HANDLE>" target="_blank" rel="noopener noreferrer">\n  Book a 30-Min Architecture Call\n</a>\n-->`,
      fileOrConfigLocation:
        "Primary landing page conversion section (above <footer>) & form API handler",
      riskAndCompatibilityNotes:
        "Placeholder `action` endpoint and Cal.com/Calendly handles are non-functional examples; connect your validated backend intake endpoint, CSRF/spam protection, and CRM routing before publishing.",
    });
  }

  // 3. HTML Core SEO Tags (<title>, <meta description>, rel="canonical", OG/Twitter)
  if (
    findingIds.has("missing-title") ||
    findingIds.has("missing-meta-desc") ||
    findingIds.has("missing-canonical") ||
    findingIds.has("canonical-inconsistent") ||
    findingIds.has("canonical-mismatch")
  ) {
    coveredFindingIds.add("missing-title");
    coveredFindingIds.add("title-length");
    coveredFindingIds.add("missing-meta-desc");
    coveredFindingIds.add("meta-desc-length");
    coveredFindingIds.add("missing-canonical");
    coveredFindingIds.add("canonical-inconsistent");
    coveredFindingIds.add("canonical-mismatch");
    coveredFindingIds.add("incomplete-og");
    coveredFindingIds.add("missing-twitter-card");

    const patchLines: string[] = [];
    if (findingIds.has("missing-title") || findingIds.has("title-length")) {
      patchLines.push(`<title>${safeTitle} | Core Capabilities</title>`);
    }
    if (findingIds.has("missing-meta-desc") || findingIds.has("meta-desc-length")) {
      patchLines.push(
        `<meta name="description" content="Explore ${safeHost}: engineered solutions, verified delivery workflows, and direct strategy consultation." />`,
      );
    }
    if (
      findingIds.has("missing-canonical") ||
      findingIds.has("canonical-inconsistent") ||
      findingIds.has("canonical-mismatch")
    ) {
      patchLines.push(`<link rel="canonical" href="${safeUrl}" />`);
    }
    if (findingIds.has("incomplete-og") || findingIds.has("missing-twitter-card")) {
      patchLines.push(
        `<meta property="og:title" content="${safeTitle}" />`,
        `<meta property="og:description" content="Explore ${safeHost} technical architecture and commercial capabilities." />`,
        `<meta property="og:image" content="${escapeHtmlAttr(new URL("/<REPLACE_WITH_OG_IMAGE>.png", finalUrl).toString())}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
      );
    }

    remediations.push({
      id: "rem-seo-head-tags",
      priority:
        findingIds.has("missing-title") || findingIds.has("canonical-inconsistent")
          ? "high"
          : "opportunity",
      category: "seo",
      finding: "Incomplete or inconsistent HTML <head> SEO & social preview metadata",
      evidence: `Title: ${evidence.seo.title ? `${evidence.seo.titleLength} chars` : "Missing"} · Meta Desc: ${evidence.seo.metaDescription ? "Present" : "Missing"} · Canonical: ${evidence.seo.canonicalUrl ?? "Missing"}`,
      recommendedCorrection:
        'Add unique `<title>`, 120–158 char `<meta name="description">`, self-consistent `rel="canonical"`, and Open Graph / Twitter Card tags.',
      copyPasteCode: patchLines.join("\n"),
      fileOrConfigLocation: "Route head() metadata configuration or base HTML <head> template",
      riskAndCompatibilityNotes:
        "Ensure dynamic routes compute unique per-page canonical URLs rather than hardcoding a single URL globally, and confirm the OG image asset exists.",
    });
  }

  // 4. Primary <h1> Heading & CSR Hydration Correction
  if (findingIds.has("missing-h1") || findingIds.has("csr-js-shell")) {
    coveredFindingIds.add("missing-h1");
    coveredFindingIds.add("csr-js-shell");
    remediations.push({
      id: "rem-h1-ssr",
      priority: "high",
      category: "aeo",
      finding: findingIds.has("csr-js-shell")
        ? "Client-side JavaScript shell hides headings and core copy before JS execution"
        : "No primary <h1> headline present in initial HTML",
      evidence: `H1 count: ${evidence.seo.h1Count} · SSR visible words: ${evidence.content.wordCount}`,
      recommendedCorrection:
        "Server-render a single clear `<h1>` headline and core summary prose directly inside initial `<main>` HTML.",
      copyPasteCode: `<main id="main-content">\n  <section>\n    <h1>${safeTitle}</h1>\n    <p>Clear summary of what ${safeHost} delivers, who it serves, and how prospects engage.</p>\n  </section>\n</main>`,
      fileOrConfigLocation: "Page entrypoint template / SSR layout component",
      riskAndCompatibilityNotes:
        "Preserve visual design tokens; limit each route to one primary <h1> followed sequentially by <h2> and <h3>.",
    });
  }

  // 5A. JSON-LD Full Schema Creation or Repair (when missing, malformed, or inconsistent)
  if (
    evidence.structuredData.totalBlocks === 0 ||
    evidence.structuredData.invalidBlocks.length > 0 ||
    evidence.structuredData.inconsistencies.length > 0
  ) {
    coveredFindingIds.add("no-jsonld");
    coveredFindingIds.add("jsonld-invalid-syntax");
    coveredFindingIds.add("jsonld-inconsistencies");
    coveredFindingIds.add("jsonld-missing-properties");

    const schemaJson = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${origin}/#organization`,
          name: evidence.seo.title?.split("|")[0]?.trim() || hostname,
          url: `${origin}/`,
          logo: `${origin}/<REPLACE_WITH_VERIFIED_LOGO_ASSET>.png`,
        },
        {
          "@type": "WebSite",
          "@id": `${origin}/#website`,
          url: `${origin}/`,
          name: hostname,
          publisher: { "@id": `${origin}/#organization` },
        },
      ],
    };

    remediations.push({
      id: "rem-jsonld-schema",
      priority: evidence.structuredData.invalidBlocks.length > 0 ? "high" : "opportunity",
      category: "aeo",
      finding:
        evidence.structuredData.invalidBlocks.length > 0
          ? "Malformed JSON-LD syntax blocks entity parsing"
          : "Missing or inconsistent Organization / WebSite JSON-LD structured data",
      evidence: `Blocks: ${evidence.structuredData.totalBlocks} (${evidence.structuredData.invalidBlocks.length} invalid JSON) · Inconsistencies: ${evidence.structuredData.inconsistencies.length}`,
      recommendedCorrection:
        "Embed valid Schema.org `@graph` JSON-LD defining Organization and WebSite entities anchored to production HTTPS URLs.",
      copyPasteCode: `<script type="application/ld+json">\n${JSON.stringify(schemaJson, null, 2)}\n</script>`,
      fileOrConfigLocation: "Root layout <head> metadata scripts array or CMS header injection",
      riskAndCompatibilityNotes:
        "Replace `<REPLACE_WITH_VERIFIED_LOGO_ASSET>` with a hosted production asset, and only declare entity attributes visibly supported on the page; structural JSON-LD validity does not guarantee Google rich results.",
    });
  } else {
    // 5B. FIX 1: Additive JSON-LD Property Patch for valid schemas missing recommended properties (e.g., Organization missing logo)
    const entitiesNeedingProps = evidence.structuredData.supportedEntities.filter(
      (e) => e.missingRecommended.length > 0,
    );
    if (entitiesNeedingProps.length > 0) {
      coveredFindingIds.add("jsonld-missing-properties");
      const additivePatches = entitiesNeedingProps.map((entity) => {
        const patchObj: Record<string, unknown> = {
          "@type": entity.type,
          ...(entity.id ? { "@id": entity.id } : {}),
        };
        for (const prop of entity.missingRecommended) {
          patchObj[prop] = buildPlaceholderFieldValue(entity.type, prop, hostname, origin);
        }
        return patchObj;
      });

      remediations.push({
        id: "rem-jsonld-properties",
        priority: "opportunity",
        category: "aeo",
        finding: `Existing Schema.org entity missing recommended property (${entitiesNeedingProps.map((e) => `${e.type}: ${e.missingRecommended.join(", ")}`).join("; ")})`,
        evidence: entitiesNeedingProps
          .map(
            (e) =>
              `${e.type}${e.id ? ` (${e.id})` : ""} missing: ${e.missingRecommended.join(", ")}`,
          )
          .join(" · "),
        recommendedCorrection:
          "Merge only the missing recommended property keys below into your existing JSON-LD entity object(s) rather than replacing your current `@graph`.",
        copyPasteCode: `// MERGE ONLY missing keys below into existing entity object(s) — DO NOT overwrite valid fields:\n${JSON.stringify(
          additivePatches.length === 1 ? additivePatches[0] : additivePatches,
          null,
          2,
        )}`,
        fileOrConfigLocation:
          "Existing JSON-LD generator / root __root.tsx or CMS structured-data block",
        riskAndCompatibilityNotes:
          "Placeholder strings wrapped in `<REPLACE_WITH_...>` require business-owner confirmation and a publicly reachable HTTPS image URL (for `logo`). Do not overwrite existing verified `@id`, `name`, `url`, or `FAQPage` nodes, and note that schema completeness does not guarantee Google rich results.",
      });
    }
  }

  // 6. Security Headers Configuration
  if (evidence.securityHeaders.missingHeaders.length > 0) {
    coveredFindingIds.add("missing-hsts");
    coveredFindingIds.add("missing-security-headers");
    remediations.push({
      id: "rem-security-headers",
      priority: "opportunity",
      category: "security",
      finding: `${evidence.securityHeaders.missingHeaders.length}/6 HTTP security headers not configured`,
      evidence: `Missing: ${evidence.securityHeaders.missingHeaders.join(", ")}`,
      recommendedCorrection:
        "Deploy missing HTTP response hardening headers at CDN / Cloudflare edge rules or `public/_headers`.",
      copyPasteCode: buildSecurityHeaderLines(evidence.securityHeaders.missingHeaders).join("\n"),
      fileOrConfigLocation:
        "public/_headers (Cloudflare Pages/Assets) or Cloudflare Transform Rules",
      riskAndCompatibilityNotes:
        "Deploy `Content-Security-Policy-Report-Only` first to audit inline scripts, third-party analytics, and embed origins before switching to enforcing CSP. Avoid framing conflicts with `X-Frame-Options` if the site intentionally embeds into partner iframes.",
    });
  }

  // 7. Accessibility Corrections (Viewport / Lang / Form Labels / Buttons / Images)
  if (
    !evidence.accessibility.hasViewportMeta ||
    evidence.accessibility.disablesUserZoom ||
    !evidence.accessibility.hasHtmlLang ||
    evidence.accessibility.unlabeledControlsCount > 0 ||
    evidence.accessibility.buttonsMissingName > 0 ||
    evidence.accessibility.imagesMissingAlt > 0
  ) {
    coveredFindingIds.add("missing-viewport");
    coveredFindingIds.add("zoom-disabled");
    coveredFindingIds.add("missing-html-lang");
    coveredFindingIds.add("controls-missing-labels");
    coveredFindingIds.add("buttons-missing-name");
    coveredFindingIds.add("images-missing-alt");

    const a11ySnippets: string[] = [];
    if (!evidence.accessibility.hasHtmlLang) a11ySnippets.push(`<html lang="en">`);
    if (!evidence.accessibility.hasViewportMeta || evidence.accessibility.disablesUserZoom) {
      a11ySnippets.push(`<meta name="viewport" content="width=device-width, initial-scale=1" />`);
    }
    if (evidence.accessibility.unlabeledControlsCount > 0) {
      a11ySnippets.push(
        `<label for="contact-email">Work Email</label>\n<input id="contact-email" type="email" name="email" required />`,
      );
    }
    if (evidence.accessibility.buttonsMissingName > 0) {
      a11ySnippets.push(`<button type="button" aria-label="Open navigation menu">...</button>`);
    }
    if (evidence.accessibility.imagesMissingAlt > 0) {
      a11ySnippets.push(
        `<!-- Meaningful image -->\n<img src="/diagram.png" alt="System architecture overview" />\n<!-- Purely decorative image -->\n<img src="/divider.svg" alt="" role="presentation" />`,
      );
    }

    remediations.push({
      id: "rem-accessibility",
      priority:
        !evidence.accessibility.hasViewportMeta || evidence.accessibility.unlabeledControlsCount > 0
          ? "high"
          : "opportunity",
      category: "accessibility",
      finding: "Accessibility metadata, control labels, or image alt coverage needs attention",
      evidence: `Zoom blocked: ${evidence.accessibility.disablesUserZoom ? "Yes" : "No"} · Unlabeled controls: ${evidence.accessibility.unlabeledControlsCount} · Unlabeled buttons: ${evidence.accessibility.buttonsMissingName} · Missing img alt: ${evidence.accessibility.imagesMissingAlt}`,
      recommendedCorrection:
        "Ensure WCAG-compliant zoomable viewport, `<html lang>`, explicit `<label for>` associations, button `aria-label` names, and descriptive `alt` text.",
      copyPasteCode: a11ySnippets.join("\n\n"),
      fileOrConfigLocation: "Root HTML document, Form components, and Media components",
      riskAndCompatibilityNotes:
        "Removing `user-scalable=no` preserves layout responsiveness provided fixed-width horizontal elements do not overflow mobile viewports.",
    });
  }

  // 8. llms.txt AEO Discovery File Recommendation
  if (
    evidence.aeo.llmsTxt.status === "missing" ||
    evidence.aeo.llmsTxt.status === "invalid_content_type"
  ) {
    remediations.push({
      id: "rem-llms-txt",
      priority: "opportunity",
      category: "aeo",
      finding: "No curated /llms.txt AI index file published",
      evidence: `${evidence.aeo.llmsTxt.url} returned status "${evidence.aeo.llmsTxt.status}"`,
      recommendedCorrection:
        "Publish a concise Markdown `/llms.txt` directory summarizing core services, canonical documentation URLs, and official entity facts.",
      copyPasteCode: `# ${safeHost}\n\n> Concise overview of core services, capabilities, and authoritative commercial documentation.\n\n## Core Pages\n- [Home](${origin}/): Company overview and solution architecture.\n- [Services](${origin}/services): Commercial service scope and delivery.\n- [Contact](${origin}/contact): Direct enquiry and consultation channels.`,
      fileOrConfigLocation: "public/llms.txt (served as text/plain; charset=utf-8)",
      riskAndCompatibilityNotes:
        "Publishing `/llms.txt` provides clean machine-readable entity orientation for supporting AI agents; it is an emerging convention and does not guarantee search engine citations.",
    });
  }

  // 9. FIX 3: Structured Manual Engineering Guidance for ALL non-patch findings (zero silent drops)
  const manualGuidance: ManualGuidanceItem[] = [];
  const emittedManualIds = new Set<string>();

  const MANUAL_SPECS: Record<string, { location: string; limitations: string }> = {
    "moderate-ttfb": {
      location: "Edge CDN cache rules (Cloudflare Cache-Control / origin SSR handler)",
      limitations:
        "Measured from single server fetch; cold origin wakeups vary across regions and require real-user/PSI telemetry for full FCP/LCP context.",
    },
    "slow-ttfb": {
      location: "Origin SSR data-fetching layer, DB queries & edge caching configuration",
      limitations:
        "Single HTTP response timing fluctuates with network distance; confirm alongside PageSpeed Insights (`PAGESPEED_API_KEY`).",
    },
    "broken-links-sample": {
      location: "Navigation bar, internal `<a href>` targets & edge 301 redirect mappings",
      limitations:
        "Covers up to 8 prioritized same-origin links preserving query parameters rather than an exhaustive multi-page crawl.",
    },
    "robots-html-fallback": {
      location: "Edge/SPA rewrite rules & static `public/robots.txt` routing",
      limitations: "Requires server routing change outside page HTML markup.",
    },
    "missing-robots-txt": {
      location: "Origin static public root (`/robots.txt`)",
      limitations:
        "Not an error condition on small sites, but explicit `Sitemap:` directives improve crawl clarity.",
    },
    "sitemap-invalid-format": {
      location: "Dynamic `/sitemap.xml` route handler or build-time XML generator",
      limitations: "Inspects declared sitemaps or default `/sitemap.xml` up to 512 KB cap.",
    },
    "missing-sitemap": {
      location: "Server/static route `/sitemap.xml` & `robots.txt` Sitemap directive",
      limitations: "Probed `robots.txt` declared sitemaps or `/sitemap.xml` only.",
    },
    "audited-url-not-in-sitemap": {
      location: "XML sitemap generator & canonical URL registry",
      limitations: "Only checks `<urlset>` entries within first 512 KB or 1 child index sitemap.",
    },
    "blocking-scripts": {
      location: "Document `<head>` script loader & Vite/bundler chunk configuration",
      limitations:
        'Requires verifying script execution order before adding `defer` or `type="module"`.',
    },
    "minor-blocking-scripts": {
      location: "Document `<head>` non-critical `<script>` elements",
      limitations: "Static HTML attribute scan does not inspect runtime dynamic script injection.",
    },
    "excessive-stylesheets": {
      location: "CSS bundler / build pipeline (combine or inline critical CSS)",
      limitations:
        "Heuristic based on stylesheet `<link>` count rather than HTTP/2 multiplexing waterfall.",
    },
    "large-html": {
      location: "SSR payload serialization, lazy routes & component hydration boundaries",
      limitations: "Measures uncompressed/decoded HTML bytes up to the 1.5 MB streaming ceiling.",
    },
    "no-compression": {
      location: "Origin web server / CDN Brotli (`br`) & `gzip` compression settings",
      limitations: "Reflects negotiated response `Content-Encoding` header for our HTTP fetch.",
    },
    "no-cache-control": {
      location: "Origin / CDN `Cache-Control` response headers",
      limitations:
        "Reflects response header on HTML document only; static asset cache headers are separate.",
    },
    "csr-perf-unverified": {
      location: "Environment config (`PAGESPEED_API_KEY`) & client bundle splitting",
      limitations:
        "Unavailable without external PageSpeed Insights API or headless browser execution.",
    },
    "aeo-ai-crawlers-blocked": {
      location: "Origin `public/robots.txt` user-agent directives",
      limitations:
        "Adjusting AI crawler rules changes technical access only and does not guarantee AI citations.",
    },
    "missing-trust-signals": {
      location: "Landing page sections adjacent to primary consultation CTAs",
      limitations:
        "Keyword scan covers static initial HTML only and may miss client-rendered testimonial widgets.",
    },
  };

  for (const finding of findings) {
    if (finding.severity === "positive") continue;
    if (coveredFindingIds.has(finding.id) || emittedManualIds.has(finding.id)) continue;

    emittedManualIds.add(finding.id);
    const spec = MANUAL_SPECS[finding.id];
    manualGuidance.push({
      id: `manual-${finding.id}`,
      sourceFindingId: finding.id,
      priority: finding.severity,
      category: finding.category,
      finding: finding.title,
      verifiedEvidence: finding.evidence ?? finding.detail,
      recommendedAction: finding.recommendation ?? finding.detail,
      implementationLocation: spec?.location ?? defaultLocationForCategory(finding.category),
      relevantLimitations: spec?.limitations ?? defaultLimitationForCategory(finding.category),
    });
  }

  const rank: Record<RemediationItem["priority"], number> = {
    critical: 0,
    high: 1,
    opportunity: 2,
  };
  return {
    remediations: remediations.sort((a, b) => rank[a.priority] - rank[b.priority]),
    manualGuidance: manualGuidance.sort((a, b) => rank[a.priority] - rank[b.priority]),
  };
}

export function buildRemediationPlan(params: {
  finalUrl: string;
  hostname: string;
  evidence: AuditEvidence;
  findings: AuditFinding[];
}): RemediationItem[] {
  return buildRemediationAndGuidancePlan(params).remediations;
}
