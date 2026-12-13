import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().max(30),
  email: z.union([z.literal(""), z.string().trim().email().max(255)]),
  message: z.string().trim().min(1).max(2000),
}).strict();

let lastAttempt = 0;
const json = (body: object, status = 200) => Response.json(body, {
  status, headers: { "Cache-Control": "no-store" },
});

export const Route = createFileRoute("/api/preview-contact")({
  server: {
    handlers: {
      GET: async () => {
        const { preview, configured } = await import("../lib/preview-mail.server").then(m => m.mailStatus());
        return preview ? json({ preview: true, configured }) : json({ error: "Not available" }, 404);
      },
      POST: async ({ request }) => {
        const mail = await import("../lib/preview-mail.server");
        const status = mail.mailStatus();
        if (!status.preview) return json({ error: "Not available" }, 404);
        if (!status.configured) return json({ error: "Preview mail configuration unavailable." }, 503);
        const origin = request.headers.get("origin");
        if (!origin || origin !== new URL(request.url).origin) return json({ error: "Invalid origin." }, 403);
        if (!request.headers.get("content-type")?.includes("application/json")) return json({ error: "Invalid request." }, 415);
        let input: unknown;
        try {
          const raw = await request.text();
          if (raw.length > 12000) return json({ error: "Message too large." }, 413);
          input = JSON.parse(raw);
        } catch { return json({ error: "Invalid request." }, 400); }
        const parsed = schema.safeParse(input);
        if (!parsed.success) return json({ error: "Check your name, email and message." }, 400);
        // Best-effort single-instance cooldown, in addition to Vercel preview authentication.
        if (Date.now() - lastAttempt < 30000) return json({ error: "Please wait 30 seconds before another test." }, 429);
        lastAttempt = Date.now();
        try {
          await mail.sendPreviewInquiry(parsed.data);
          console.info("SPICIA preview SMTP test: accepted");
          return json({ ok: true });
        } catch (error) {
          const code = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "UNKNOWN";
          console.warn("SPICIA preview SMTP test: failed", /^[A-Z0-9_]{1,40}$/.test(code) ? code : "UNKNOWN");
          return json({ error: "Mail server did not confirm acceptance. Please try again later." }, 502);
        }
      },
    },
  },
});
