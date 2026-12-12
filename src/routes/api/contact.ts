import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const transcriptEntrySchema = z.object({
  role: z.string().max(50),
  content: z.string().max(4000),
});

const contactSchema = z.object({
  name: z.string().trim().max(100).optional().nullable(),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(150).optional().nullable(),
  message: z.string().trim().min(1).max(4000),
  audit_transcript: z.array(transcriptEntrySchema).max(50).optional(),
});

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let raw: unknown;
        try {
          raw = await request.json();
        } catch {
          return Response.json({ ok: false }, { status: 400 });
        }

        const parsed = contactSchema.safeParse(raw);
        if (!parsed.success) {
          console.warn("[Kavolith Group] contact validation failed:", parsed.error.flatten());
          return Response.json(
            { ok: false, status: "invalid", error: parsed.error.flatten() },
            { status: 400 },
          );
        }
        const body = parsed.data;

        const payload = {
          source: "kavolith.com/web",
          received_at: new Date().toISOString(),
          lead: {
            name: body.name ?? null,
            email: body.email,
            company: body.company ?? null,
            message: body.message,
          },
          audit_transcript: body.audit_transcript ?? [],
        };

        const results: Record<string, unknown> = {};
        let hadFailure = false;
        let deliveredToAny = false;

        // 1) Email alert framework
        const resendKey = process.env.RESEND_API_KEY;
        const alertTo = process.env.CONTACT_ALERT_EMAIL;
        const alertFrom = process.env.CONTACT_ALERT_FROM;
        if (resendKey && alertTo && alertFrom) {
          try {
            const r = await fetch("https://api.resend.com/emails", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${resendKey}`,
              },
              body: JSON.stringify({
                from: alertFrom,
                to: [alertTo],
                subject: `[Kavolith Group] New inbound enquiry: ${body.email}`,
                text: JSON.stringify(payload, null, 2),
              }),
            });
            results.email = { status: r.status, delivered: r.ok };
            if (!r.ok) {
              hadFailure = true;
            } else {
              deliveredToAny = true;
            }
          } catch (e) {
            results.email = { error: String(e), delivered: false };
            hadFailure = true;
          }
        } else {
          results.email = { status: "not_configured", delivered: false };
        }

        // 2) Make.com webhook
        const makeUrl = process.env.MAKE_WEBHOOK_URL;
        if (makeUrl) {
          try {
            const r = await fetch(makeUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            });
            results.make = { status: r.status, delivered: r.ok };
            if (!r.ok) {
              hadFailure = true;
            } else {
              deliveredToAny = true;
            }
          } catch (e) {
            results.make = { error: String(e), delivered: false };
            hadFailure = true;
          }
        } else {
          results.make = { status: "not_configured", delivered: false };
        }

        // Distinct delivery states:
        // - "failed": configured upstream destination returned an error
        // - "delivered": successfully dispatched to configured external channels
        // - "accepted": valid enquiry accepted and logged locally; upstream channels unconfigured
        const deliveryState = hadFailure ? "failed" : deliveredToAny ? "delivered" : "accepted";

        console.log(
          `[Kavolith Group] contact submission [${deliveryState}]:`,
          JSON.stringify({ payload, results, delivery_state: deliveryState }),
        );

        if (deliveryState === "failed") {
          return Response.json(
            {
              ok: false,
              status: "failed",
              error: "Upstream delivery failure encountered.",
              results,
            },
            { status: 502 },
          );
        }

        return Response.json({
          ok: true,
          status: deliveryState,
          message:
            deliveryState === "delivered"
              ? "Enquiry received and delivered to notification channels."
              : "Enquiry accepted and logged locally. Upstream notification channels not configured in environment.",
          results,
        });
      },
    },
  },
});
