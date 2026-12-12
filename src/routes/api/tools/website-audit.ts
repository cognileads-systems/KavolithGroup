import { createFileRoute } from "@tanstack/react-router";
import {
  AuditRequestSchema,
  AuditSecurityError,
  enforceAuditRateLimit,
  extractClientKey,
  runWebsiteAudit,
} from "@/lib/website-audit";

export const Route = createFileRoute("/api/tools/website-audit")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const clientKey = extractClientKey(request);
        const limit = enforceAuditRateLimit(clientKey);
        if (!limit.allowed) {
          return Response.json(
            {
              ok: false,
              code: "RATE_LIMITED",
              error: "Rate limit exceeded. Please wait before submitting another audit.",
            },
            {
              status: 429,
              headers: {
                "Retry-After": String(limit.retryAfterSec ?? 30),
                "Cache-Control": "no-store",
              },
            },
          );
        }

        let raw: unknown;
        try {
          raw = await request.json();
        } catch {
          return Response.json(
            { ok: false, code: "INVALID_JSON", error: "Malformed JSON request body." },
            { status: 400, headers: { "Cache-Control": "no-store" } },
          );
        }

        const parsed = AuditRequestSchema.safeParse(raw);
        if (!parsed.success) {
          return Response.json(
            {
              ok: false,
              code: "INVALID_URL",
              error: parsed.error.issues[0]?.message || "Please enter a valid website URL.",
            },
            { status: 400, headers: { "Cache-Control": "no-store" } },
          );
        }

        try {
          const report = await runWebsiteAudit(parsed.data.url, {
            checkSampleLinks: parsed.data.checkSampleLinks,
          });
          return Response.json(
            { ok: true, report },
            {
              status: 200,
              headers: {
                "Cache-Control": "no-store",
                "X-Content-Type-Options": "nosniff",
              },
            },
          );
        } catch (err) {
          if (err instanceof AuditSecurityError) {
            return Response.json(
              {
                ok: false,
                code: err.code,
                error: err.message,
              },
              { status: err.httpStatus, headers: { "Cache-Control": "no-store" } },
            );
          }

          console.error("[Kavolith Website Audit] unexpected inspection error:", err);
          return Response.json(
            {
              ok: false,
              code: "INTERNAL_ERROR",
              error: "Unable to complete website inspection safely.",
            },
            { status: 500, headers: { "Cache-Control": "no-store" } },
          );
        }
      },
    },
  },
});
