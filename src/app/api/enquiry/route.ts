import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        message: firstIssue?.message || "Please check all required fields.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || "hello@gromighty.com";
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL || "onboarding@resend.dev";

  if (!resendApiKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "CONFIGURATION_REQUIRED",
        message:
          "Your enquiry passed validation, but RESEND_API_KEY is not configured in this environment. Configure .env.local to enable live email delivery, or contact GROMIGHTY directly via email or WhatsApp.",
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const textBody = [
    `New GROMIGHTY Project Enquiry`,
    ``,
    `Full Name: ${data.fullName}`,
    `Business Name: ${data.businessName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Industry: ${data.industry}`,
    `Project Scope: ${data.projectScope}`,
    `Consultation Requested: ${data.requestConsultation ? "Yes" : "No"}`,
    `Services Required: ${data.services.join(", ")}`,
    ``,
    `Description:`,
    data.description,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: `Project Enquiry — ${data.businessName} (${data.fullName})`,
        text: textBody,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unable to deliver your enquiry at the moment. Please try again or contact us via email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your project enquiry has been delivered to GROMIGHTY. We will follow up shortly.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Network error while sending enquiry. Please contact us directly via email or WhatsApp.",
      },
      { status: 502 }
    );
  }
}
