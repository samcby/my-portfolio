import { NextResponse } from "next/server";

export const runtime = "nodejs";

const DEFAULT_FORM_ID = "xzegojrl";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimits = new Map();

const deliveryUnavailable = (status) =>
  NextResponse.json(
    { message: "Online delivery is temporarily unavailable. Please use the direct email link." },
    { status }
  );

const cleanValue = (value, maxLength) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const getClientAddress = (request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
  request.headers.get("x-real-ip") ||
  "unknown";

const isRateLimited = (clientAddress) => {
  const now = Date.now();
  const existing = rateLimits.get(clientAddress);

  if (!existing || now - existing.startedAt > RATE_LIMIT_WINDOW_MS) {
    rateLimits.set(clientAddress, { count: 1, startedAt: now });
    return false;
  }

  existing.count += 1;
  return existing.count > RATE_LIMIT_MAX_REQUESTS;
};

const isSameOrigin = (request) => {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return true;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
};

export async function POST(request) {
  try {
    if (!isSameOrigin(request)) {
      return NextResponse.json(
        { message: "This request could not be verified." },
        { status: 403 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ message: "Invalid form submission." }, { status: 400 });
    }
    const website = cleanValue(body.website, 200);

    // Silently accept bot submissions so the honeypot is not disclosed.
    if (website) {
      return NextResponse.json({ ok: true });
    }

    if (isRateLimited(getClientAddress(request))) {
      return NextResponse.json(
        { message: "Too many messages were submitted. Please try again later." },
        { status: 429 }
      );
    }

    const name = cleanValue(body.name, 100);
    const email = cleanValue(body.email, 254);
    const subject = cleanValue(body.subject, 150).replace(/[\r\n]+/g, " ");
    const message = cleanValue(body.message, 5000);

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { message: "Please complete every required field." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const formId = process.env.FORMSPREE_FORM_ID?.trim() || DEFAULT_FORM_ID;
    if (!/^[a-zA-Z0-9_-]+$/.test(formId)) {
      return deliveryUnavailable(503);
    }

    // Identify the contact page without forwarding cookies or URL parameters.
    const origin = request.headers.get("origin") || new URL(request.url).origin;
    const response = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      redirect: "error",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Referer: new URL("/contact", origin).href,
      },
      body: JSON.stringify({
        name,
        email,
        subject: `[Portfolio] ${subject}`,
        message,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) return deliveryUnavailable(response.status === 429 ? 429 : 502);

    const result = await response.json().catch(() => null);
    // Formspree returns a next URL on success. Keep the visitor on this page.
    if (result?.error || result?.errors?.length || typeof result?.next !== "string") {
      return deliveryUnavailable(502);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API error:", error.name);
    return deliveryUnavailable(error.name === "TimeoutError" ? 504 : 502);
  }
}
