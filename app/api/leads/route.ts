/* Proxies website enquiries to the Laravel lead inbox. The token never reaches the browser. */
const FIELDS = ["type", "name", "email", "phone", "service", "destination", "residence", "age", "education", "experience", "requirements", "consent"] as const;
const fail = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("The enquiry could not be read.", 400);

  const lead: Record<string, string> = {};
  for (const f of FIELDS) lead[f] = String(body[f] ?? "").trim().slice(0, 2000);
  if (!lead.name || !/^\S+@\S+\.\S+$/.test(lead.email) || !lead.phone || !lead.service || !lead.consent)
    return fail("Fill in your name, a valid email, phone number, service and consent.", 422);

  const url = process.env.LEADS_API_URL;
  const token = process.env.LEADS_API_TOKEN;
  if (!url || !token) return fail("Online enquiry delivery is unavailable. Please contact us on WhatsApp.", 503);

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ ...lead, submitted_at: new Date().toISOString() }),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  const receipt = await res?.json().catch(() => null);
  if (res?.status === 422 && typeof receipt?.message === "string") return fail(receipt.message, 422);
  if (res?.status !== 201 || receipt?.ok !== true || !Number.isSafeInteger(receipt.reference) || receipt.reference < 1) {
    return fail("We could not confirm receipt of your enquiry. Please try again or message us on WhatsApp.", 502);
  }
  return Response.json({ ok: true, reference: receipt.reference }, { status: 201 });
}
