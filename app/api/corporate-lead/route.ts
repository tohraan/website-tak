import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE } from "@/data/site";

// Resend's shared testing sender — works immediately with just an API key,
// no domain verification required. Swap for an address on a verified custom
// domain (e.g. hello@theaviatorskeep.com) once one is set up in Resend for a
// more professional "From" address.
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "The Aviator's Keep <onboarding@resend.dev>";

// Visitor text goes into HTML emails, one of them sent to an address the
// visitor chose, so it must not be able to carry markup.
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  // Honeypot: a field real visitors never see or fill in. Any value here
  // means a bot filled the whole form — silently succeed without sending.
  const website = typeof body.website === "string" ? body.website.trim() : "";

  if (website) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !details) {
    return NextResponse.json(
      { error: "Name, email, and a few details about your enquiry are required." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const ownerEmail = process.env.CORPORATE_LEAD_EMAIL;

  if (!apiKey || !ownerEmail) {
    console.error(
      "Corporate lead form: missing RESEND_API_KEY or CORPORATE_LEAD_EMAIL env var — cannot send email."
    );
    return NextResponse.json(
      { error: "This form isn't fully set up yet — please reach out on WhatsApp instead." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  const summaryRows = [
    ["Name", name],
    ["Company", company || "—"],
    ["Email", email],
    ["Phone", phone || "—"],
  ];

  const ownerHtml = `
    <div style="font-family: Arial, sans-serif; color: #000;">
      <h2 style="margin-bottom: 4px;">New corporate enquiry</h2>
      <p style="color: #555; margin-top: 0;">via ${SITE.name} — Corporate page</p>
      <table cellpadding="6" style="border-collapse: collapse; margin: 16px 0;">
        ${summaryRows
          .map(
            ([label, value]) =>
              `<tr><td style="color:#555; vertical-align:top;">${label}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`
          )
          .join("")}
      </table>
      <p style="white-space: pre-wrap;">${escapeHtml(details)}</p>
    </div>
  `;

  const leadHtml = `
    <div style="font-family: Arial, sans-serif; color: #000;">
      <p>Hi ${escapeHtml(name)},</p>
      <p>Thanks for reaching out to ${SITE.name} about a corporate order — we've got your request and will follow up personally within a day or two with real specifics.</p>
      <p style="color: #555;">What you sent us:</p>
      <p style="white-space: pre-wrap; border-left: 3px solid #f5c518; padding-left: 12px;">${escapeHtml(details)}</p>
      <p>If it's easier to talk it through directly in the meantime, message us on WhatsApp: ${waLinkPlain()}</p>
      <p>— ${SITE.name}</p>
    </div>
  `;

  function waLinkPlain() {
    return `https://wa.me/${SITE.whatsappNumber}`;
  }

  try {
    await Promise.all([
      resend.emails.send({
        from: FROM_EMAIL,
        to: ownerEmail,
        replyTo: email,
        subject: `New corporate enquiry — ${company || name}`,
        html: ownerHtml,
      }),
      resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: `We've got your request — ${SITE.name}`,
        html: leadHtml,
      }),
    ]);
  } catch (err) {
    console.error("Corporate lead form: Resend send failed", err);
    return NextResponse.json(
      { error: "Something went wrong sending this — please try WhatsApp instead." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
