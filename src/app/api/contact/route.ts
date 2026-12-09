import { NextResponse } from "next/server";

/**
 * Enquiry form endpoint. Sends each enquiry as an email through Resend
 * (https://resend.com) once these are set in hosting:
 *
 *   RESEND_API_KEY      API key from Resend
 *   CONTACT_TO_EMAIL    the clinic inbox that receives enquiries
 *   CONTACT_FROM_EMAIL  sender on a domain verified in Resend,
 *                       e.g. "The Longevity Room <enquiries@yourdomain.com>"
 *
 * Until they are set it answers 503, and the form tells the visitor to use
 * email instead (or opens their email app if the clinic email is known).
 */

const limits = { name: 120, email: 200, phone: 40, topic: 60, message: 5000 } as const;
type Field = keyof typeof limits;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Hidden field that people never see; bots that fill it are quietly ignored.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const f = Object.fromEntries(
    (Object.keys(limits) as Field[]).map((k) => [k, clean(body[k], limits[k])]),
  ) as Record<Field, string>;

  if (!f.name || !f.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: f.email,
      subject: `Website enquiry: ${f.topic || "General"} from ${f.name}`,
      text: [
        `Name: ${f.name}`,
        `Email: ${f.email}`,
        `Phone: ${f.phone || "-"}`,
        `Topic: ${f.topic || "-"}`,
        "",
        f.message,
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("Enquiry email failed", res.status, await res.text());
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
