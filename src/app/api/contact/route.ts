import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/data/site";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateLimit = checkRateLimit(ip);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many messages sent from this connection. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    let rawBody: unknown;

    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    if (
      typeof rawBody === "object" &&
      rawBody !== null &&
      "website" in rawBody &&
      typeof (rawBody as { website?: unknown }).website === "string" &&
      (rawBody as { website: string }).website.trim().length > 0
    ) {
      return NextResponse.json(
        {
          message:
            "Thanks for reaching out! I've received your message and will get back to you soon.",
        },
        { status: 200 }
      );
    }

    const parsed = contactFormSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      businessName,
      projectType,
      timeline,
      description,
      formLoadedAt,
    } = parsed.data;

    if (formLoadedAt && Date.now() - formLoadedAt < 1500) {
      return NextResponse.json(
        {
          message:
            "Thanks for reaching out! I've received your message and will get back to you soon.",
        },
        { status: 200 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (!apiKey || !fromEmail || !toEmail) {
      return NextResponse.json(
        {
          error:
            "Email delivery isn't configured yet. Please reach out directly using the email address on this page.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeBusiness = businessName ? escapeHtml(businessName) : "Not provided";
    const safeProjectType = escapeHtml(projectType);
    const safeTimeline = escapeHtml(timeline);
    const safeDescription = escapeHtml(description).replaceAll("\n", "<br />");

    const [ownerResult, prospectResult] = await Promise.all([
      resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `New Enquiry (${siteConfig.brandName}): ${projectType} — ${name}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #141413; line-height: 1.6; max-width: 600px;">
            <h2 style="margin: 0 0 16px; font-size: 20px;">New Project Enquiry — ${siteConfig.brandName}</h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #57534E; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${safeName}</td></tr>
              <tr><td style="padding: 8px 0; color: #57534E;">Email</td><td style="padding: 8px 0;">${safeEmail}</td></tr>
              <tr><td style="padding: 8px 0; color: #57534E;">Company</td><td style="padding: 8px 0;">${safeBusiness}</td></tr>
              <tr><td style="padding: 8px 0; color: #57534E;">Project Type</td><td style="padding: 8px 0;">${safeProjectType}</td></tr>
              <tr><td style="padding: 8px 0; color: #57534E;">Timeline</td><td style="padding: 8px 0;">${safeTimeline}</td></tr>
            </table>
            <div style="padding: 16px; background: #FAF9F6; border: 1px solid #E6E3DC; border-radius: 8px; font-size: 14px;">
              <p style="margin: 0 0 8px; font-weight: 600;">Project Details</p>
              <p style="margin: 0;">${safeDescription}</p>
            </div>
          </div>
        `,
      }),
      resend.emails.send({
        from: fromEmail,
        to: [email],
        replyTo: toEmail,
        subject: `Got your note — ${siteConfig.name} (${siteConfig.brandName})`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #141413; line-height: 1.6; max-width: 600px;">
            <p style="margin: 0 0 16px;">Hi ${safeName},</p>
            <p style="margin: 0 0 16px;">
              Thanks for writing in about your <strong>${safeProjectType}</strong> project.
              I've received your note and will look through the details shortly.
            </p>
            <p style="margin: 0 0 16px;">
              I usually reply within a day or two with initial thoughts or a couple of quick follow-up questions.
            </p>
            <p style="margin: 24px 0 0; color: #57534E; font-size: 14px;">
              Best,<br />
              <strong style="color: #141413;">${siteConfig.name}</strong><br />
              ${siteConfig.brandName} · ${siteConfig.domainLabel}
            </p>
          </div>
        `,
      }),
    ]);

    if (ownerResult.error) {
      return NextResponse.json(
        {
          error:
            "Could not send your message right now. Please try again shortly or email me directly.",
        },
        { status: 502 }
      );
    }

    void prospectResult;

    return NextResponse.json(
      {
        message:
          "Thanks for reaching out! I've received your message and will get back to you soon.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Something went wrong while sending your message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
