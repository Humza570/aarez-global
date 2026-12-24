/* Proxies website enquiries to the Laravel lead inbox. The token never reaches the browser. */
const FIELDS = ["type", "name", "email", "phone", "service", "destination", "residence", "age", "education", "experience", "requirements", "consent"] as const;
const fail = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("The enquiry could not be read.", 400);
  if (body.website) return Response.json({ ok: true }); // honeypot: silently drop bots

  const lead: Record<string, string> = {};
  for (const f of FIELDS) lead[f] = String(body[f] ?? "").trim().slice(0, 2000);
  if (!lead.name || !/^\S+@\S+\.\S+$/.test(lead.email) || !lead.phone || !lead.service || !lead.consent)
    return fail("Fill in your name, a valid email, phone number, service and consent.", 422);

  const url = process.env.LEADS_API_URL;
  if (!url) return Response.json({ ok: true, preview: true });

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Bearer ${process.env.LEADS_API_TOKEN ?? ""}` },
    body: JSON.stringify({ ...lead, submitted_at: new Date().toISOString() }),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  if (!res?.ok) return fail("We could not receive your enquiry just now. Please try again or message us on WhatsApp.", 502);
  return Response.json({ ok: true });
}
