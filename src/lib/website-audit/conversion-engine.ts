import {
  getElementText,
  hasAncestorTag,
  isHiddenByAncestry,
  type HtmlDocument,
  type HtmlElementNode,
} from "./html-dom";
import type {
  AuditEvidence,
  ConversionIntelligenceReport,
  ConversionRecommendation,
} from "./types";

const ACTION_CTA_TERMS = [
  "book",
  "consultation",
  "schedule",
  "demo",
  "contact",
  "get started",
  "request",
  "quote",
  "enquire",
  "inquire",
  "trial",
  "audit",
  "apply",
  "talk to",
  "speak with",
];

const WEAK_GENERIC_CTAS = new Set([
  "learn more",
  "read more",
  "click here",
  "more",
  "submit",
  "view",
  "details",
]);

const BOOKING_DOMAINS: Array<{ domain: string; label: string }> = [
  { domain: "calendly.com", label: "Calendly" },
  { domain: "cal.com", label: "Cal.com" },
  { domain: "meetings.hubspot.com", label: "HubSpot Meetings" },
  { domain: "hubspot.com/meetings", label: "HubSpot Meetings" },
  { domain: "tidycal.com", label: "TidyCal" },
  { domain: "acuityscheduling.com", label: "Acuity Scheduling" },
  { domain: "typeform.com", label: "Typeform" },
  { domain: "savvycal.com", label: "SavvyCal" },
];

const COMMERCIAL_INTENT_KEYWORDS = [
  "consultation",
  "pricing",
  "enterprise",
  "automation",
  "consulting",
  "platform",
  "software",
  "audit",
  "services",
  "solutions",
];

function isHeroOrHeaderZone(el: HtmlElementNode, firstSection: HtmlElementNode | null): boolean {
  if (hasAncestorTag(el, "header") || hasAncestorTag(el, "nav")) return true;
  if (!firstSection) return false;
  let curr: HtmlElementNode | null = el;
  while (curr) {
    if (curr === firstSection) return true;
    curr = curr.parent;
  }
  return false;
}

export function buildConversionIntelligence(params: {
  doc: HtmlDocument;
  conversionScore: number;
  usesHttps: boolean;
  accessibility: AuditEvidence["accessibility"];
  conversionBase: AuditEvidence["conversion"];
}): ConversionIntelligenceReport {
  const { doc, conversionScore, usesHttps, accessibility, conversionBase } = params;

  const firstSection =
    doc
      .firstByTag("main")
      ?.children.find((c): c is HtmlElementNode => c.type === "element" && c.tag === "section") ??
    doc.firstByTag("section");

  let aboveFoldOrHeroCtaCount = 0;
  let bodyCtaCount = 0;
  let footerOnlyCtaCount = 0;
  let weakGenericCtaCount = 0;
  const primaryCtaSamples: string[] = [];

  let telLinksCount = 0;
  let whatsappLinksCount = 0;
  let hasMailto = false;
  const bookingProvidersSet = new Set<string>();

  for (const a of doc.byTag("a")) {
    if (isHiddenByAncestry(a)) continue;
    const href = (a.attrs.href ?? "").trim();
    const lowerHref = href.toLowerCase();
    const rawText = getElementText(a, { skipInvisibleTags: true });
    const text = (rawText || a.attrs["aria-label"] || "").trim().toLowerCase();

    if (lowerHref.startsWith("mailto:")) hasMailto = true;
    if (lowerHref.startsWith("tel:")) telLinksCount++;
    if (
      lowerHref.includes("wa.me/") ||
      lowerHref.includes("api.whatsapp.com") ||
      lowerHref.startsWith("whatsapp://")
    ) {
      whatsappLinksCount++;
    }

    for (const bp of BOOKING_DOMAINS) {
      if (lowerHref.includes(bp.domain)) bookingProvidersSet.add(bp.label);
    }

    if (WEAK_GENERIC_CTAS.has(text)) {
      weakGenericCtaCount++;
    }

    const isActionCta = ACTION_CTA_TERMS.some((kw) => text.includes(kw));
    if (isActionCta) {
      if (hasAncestorTag(a, "footer")) {
        footerOnlyCtaCount++;
      } else if (isHeroOrHeaderZone(a, firstSection)) {
        aboveFoldOrHeroCtaCount++;
        if (primaryCtaSamples.length < 5 && rawText) primaryCtaSamples.push(rawText.slice(0, 60));
      } else {
        bodyCtaCount++;
        if (primaryCtaSamples.length < 5 && rawText) primaryCtaSamples.push(rawText.slice(0, 60));
      }
    }
  }

  for (const iframe of doc.byTag("iframe")) {
    const src = (iframe.attrs.src ?? "").toLowerCase();
    for (const bp of BOOKING_DOMAINS) {
      if (src.includes(bp.domain)) bookingProvidersSet.add(bp.label);
    }
  }

  for (const btn of doc.byTag("button")) {
    if (isHiddenByAncestry(btn)) continue;
    const rawText = getElementText(btn, { skipInvisibleTags: true });
    const text = (rawText || btn.attrs["aria-label"] || "").trim().toLowerCase();
    if (WEAK_GENERIC_CTAS.has(text)) weakGenericCtaCount++;

    if (ACTION_CTA_TERMS.some((kw) => text.includes(kw))) {
      if (hasAncestorTag(btn, "footer")) {
        footerOnlyCtaCount++;
      } else if (isHeroOrHeaderZone(btn, firstSection)) {
        aboveFoldOrHeroCtaCount++;
        if (primaryCtaSamples.length < 5 && rawText) primaryCtaSamples.push(rawText.slice(0, 60));
      } else {
        bodyCtaCount++;
        if (primaryCtaSamples.length < 5 && rawText) primaryCtaSamples.push(rawText.slice(0, 60));
      }
    }
  }

  // Forms inspection
  const forms = doc.byTag("form");
  let totalVisibleFields = 0;
  let maxFieldsInSingleForm = 0;
  let hasSubmitAction = false;

  for (const form of forms) {
    let fieldCount = 0;
    const walkForm = (node: HtmlElementNode) => {
      for (const child of node.children) {
        if (child.type !== "element") continue;
        if (child.tag === "textarea" || child.tag === "select") {
          fieldCount++;
        } else if (child.tag === "input") {
          const t = (child.attrs.type ?? "text").toLowerCase();
          if (t === "submit" || t === "image") hasSubmitAction = true;
          else if (!["hidden", "button", "reset"].includes(t)) fieldCount++;
        } else if (child.tag === "button") {
          const t = (child.attrs.type ?? "submit").toLowerCase();
          if (t === "submit") hasSubmitAction = true;
        }
        walkForm(child);
      }
    };
    walkForm(form);
    totalVisibleFields += fieldCount;
    if (fieldCount > maxFieldsInSingleForm) maxFieldsInSingleForm = fieldCount;
  }

  // Trust Categories
  const bodyEl = doc.firstByTag("body") ?? doc.root;
  const fullText = getElementText(bodyEl, { skipInvisibleTags: true }).toLowerCase();
  const categoriesDetected: string[] = [];
  if (usesHttps) categoriesDetected.push("HTTPS Transport Security");
  if (/case stud|testimonial|client|review|trusted by/.test(fullText)) {
    categoriesDetected.push("Client Proof & Testimonials");
  }
  if (/pricing|transparent|packages|plan|quote/.test(fullText)) {
    categoriesDetected.push("Pricing & Scope Transparency");
  }
  if (/iso|soc ?2|gdpr|compliance|security|sla|guarantee/.test(fullText)) {
    categoriesDetected.push("Governance & Compliance Signals");
  }

  const detectedCommercialIntents = COMMERCIAL_INTENT_KEYWORDS.filter((k) => fullText.includes(k));
  const ctaMatchesCommercialIntent =
    aboveFoldOrHeroCtaCount + bodyCtaCount > 0 && detectedCommercialIntents.length > 0;

  // Friction factors
  const frictionFactors: string[] = [];
  if (!usesHttps) frictionFactors.push("Insecure HTTP transport triggers browser trust warnings");
  if (aboveFoldOrHeroCtaCount === 0) {
    frictionFactors.push(
      "No explicit conversion CTA button/link found in header or opening hero section",
    );
  }
  if (forms.length === 0 && bookingProvidersSet.size === 0) {
    frictionFactors.push(
      "No interactive enquiry form or scheduling widget present on inspected URL",
    );
  }
  if (maxFieldsInSingleForm > 6) {
    frictionFactors.push(
      `Long form with ${maxFieldsInSingleForm} visible inputs increases abandonment friction`,
    );
  }
  if (accessibility.unlabeledControlsCount > 0) {
    frictionFactors.push(
      `${accessibility.unlabeledControlsCount} form input(s) lack accessible labels`,
    );
  }
  if (whatsappLinksCount === 0 && telLinksCount === 0) {
    frictionFactors.push(
      "No instant telephone (`tel:`) or WhatsApp (`wa.me`) direct channel detected",
    );
  }
  if (weakGenericCtaCount > 0 && primaryCtaSamples.length === 0) {
    frictionFactors.push(
      `${weakGenericCtaCount} generic CTA label(s) ("Learn more" / "Submit") without clear next step`,
    );
  }

  // Fact-vs-Impact Prioritized Recommendations
  const recommendations: ConversionRecommendation[] = [];

  if (
    !conversionBase.hasForm &&
    !conversionBase.hasContactLink &&
    !conversionBase.hasDirectContactChannel &&
    !conversionBase.hasBookingEmbed
  ) {
    recommendations.push({
      id: "conv-no-capture-path",
      priority: "critical",
      title: "Establish a primary lead capture and consultation pathway",
      observedFact:
        "Observed 0 <form> elements, 0 booking scheduler embeds, 0 contact page links, and 0 mailto/tel/WhatsApp channels on the inspected HTML document.",
      inferredBusinessImpact:
        "Inferred Business Impact: Qualified prospects cannot initiate an enquiry or meeting directly from this page, forcing bounce or manual domain search.",
      recommendedAction:
        "Place one unambiguous hero CTA linking to a qualification form or calendar booking flow alongside direct contact channels.",
    });
  } else {
    if (aboveFoldOrHeroCtaCount === 0) {
      recommendations.push({
        id: "conv-missing-hero-cta",
        priority: "high",
        title: "Add an explicit action CTA in the header and hero fold",
        observedFact: `Observed ${aboveFoldOrHeroCtaCount} action CTA(s) in <header>/<nav>/opening section (vs ${bodyCtaCount} body and ${footerOnlyCtaCount} footer CTAs).`,
        inferredBusinessImpact:
          "Inferred Business Impact: Above-the-fold visitors who do not scroll immediately miss the primary next step.",
        recommendedAction:
          'Add one outcome-driven button (e.g. "Book Strategy Consultation") in the opening section and top navigation.',
      });
    }

    if (forms.length === 0 && bookingProvidersSet.size === 0) {
      recommendations.push({
        id: "conv-no-form-or-scheduler",
        priority: "opportunity",
        title: "Embed an interactive enquiry form or meeting scheduler",
        observedFact:
          "Observed 0 inline <form> elements and 0 calendar embeds on this landing page.",
        inferredBusinessImpact:
          "Inferred Business Impact: Additional click hops to external pages may leak high-intent mobile traffic.",
        recommendedAction:
          "Introduce a concise 3–4 field intake form or instant Cal.com/Calendly embed below core proof sections.",
      });
    }
  }

  if (whatsappLinksCount === 0 && telLinksCount === 0) {
    recommendations.push({
      id: "conv-no-whatsapp-tel",
      priority: "opportunity",
      title: "Provide click-to-call or WhatsApp fast-track enquiry option",
      observedFact: `Observed ${telLinksCount} tel: link(s) and ${whatsappLinksCount} WhatsApp link(s) across ${doc.byTag("a").length} anchors.`,
      inferredBusinessImpact:
        "Inferred Business Impact: Mobile and regional B2B decision-makers expecting real-time messaging cannot start instant conversations.",
      recommendedAction:
        "Expose an optional click-to-call `tel:` number or verified WhatsApp business link inside navigation/footer or contact drawers.",
    });
  }

  if (maxFieldsInSingleForm > 6) {
    recommendations.push({
      id: "conv-high-form-friction",
      priority: "high",
      title: "Trim initial lead form fields to reduce friction",
      observedFact: `Observed single HTML form with ${maxFieldsInSingleForm} visible inputs/controls.`,
      inferredBusinessImpact:
        "Inferred Business Impact: Asking excessive qualifying details upfront depresses initial form completion rates on mobile devices.",
      recommendedAction:
        "Limit first-step forms to Name, Work Email, Company, and Scope Note, enriching company context post-submit.",
    });
  }

  if (categoriesDetected.length <= 1) {
    recommendations.push({
      id: "conv-weak-trust-signals",
      priority: "opportunity",
      title: "Position verifiable proof & scope clarity near conversion CTAs",
      observedFact: `Observed ${categoriesDetected.length} trust cue category(s) in static HTML (${categoriesDetected.join(", ") || "none"}).`,
      inferredBusinessImpact:
        "Inferred Business Impact: Enterprise buyers delay booking when pricing transparency, case proof, or delivery guarantees are absent.",
      recommendedAction:
        "Surface concrete delivery benchmarks, governance guarantees, or case proof directly beside booking CTAs.",
    });
  }

  return {
    score: conversionScore,
    ctaPlacement: {
      aboveFoldOrHeroCtaCount,
      bodyCtaCount,
      footerOnlyCtaCount,
      primaryCtaSamples,
      weakGenericCtaCount,
    },
    channels: {
      hasContactPageLink: conversionBase.hasContactLink,
      hasMailto,
      hasTel: telLinksCount > 0,
      telLinksCount,
      hasWhatsApp: whatsappLinksCount > 0,
      whatsappLinksCount,
      hasBookingScheduler: bookingProvidersSet.size > 0,
      bookingProviders: Array.from(bookingProvidersSet),
    },
    forms: {
      formCount: forms.length,
      totalVisibleFields,
      maxFieldsInSingleForm,
      hasSubmitAction,
      unlabeledControlsCount: accessibility.unlabeledControlsCount,
    },
    trustSignals: {
      hasHttps: usesHttps,
      categoriesDetected,
    },
    frictionFactors,
    serviceRelevance: {
      detectedCommercialIntents: detectedCommercialIntents.slice(0, 8),
      ctaMatchesCommercialIntent,
    },
    recommendations,
  };
}
