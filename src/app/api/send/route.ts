import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { Resend } from "resend";
import { z } from "zod";

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimit.size > 500)
    for (const [key, value] of rateLimit)
      if (value.resetAt < now) rateLimit.delete(key);
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

const Email = z.object({
  fullName: z.string().trim().max(100).min(2, "Full name is invalid!"),
  email: z.string().trim().max(254).email({ message: "Email is invalid!" }),
  message: z.string().trim().max(4000).min(10, "Message is too short!"),
});

function mailSettings() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM?.trim();
  if (!apiKey || !from) return null;
  // The shared Resend sender can only be used for tests.
  if (process.env.NODE_ENV === "production" && /@resend\.dev>?$/i.test(from)) {
    return null;
  }
  return { apiKey, from };
}

export async function GET() {
  // Web3Forms free submissions go directly from the browser. Only its public
  // form ID belongs in this response. Resend credentials stay on the server.
  const key = z.string().uuid().safeParse(process.env.WEB3FORMS_ACCESS_KEY?.trim());
  return Response.json(
    key.success
      ? { delivery: "web3forms", accessKey: key.data }
      : { delivery: mailSettings() ? "server" : "unavailable" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    if (Number(req.headers.get("content-length")) > 20000)
      return Response.json({ error: "Too large" }, { status: 413 });
    if (isRateLimited(ip.split(",")[0].trim())) {
      return Response.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    const body = await req.json();
    const {
      success: zodSuccess,
      data: zodData,
      error: zodError,
    } = Email.safeParse(body);
    if (!zodSuccess)
      return Response.json({ error: zodError?.message }, { status: 400 });

    const settings = mailSettings();
    if (!settings) {
      return Response.json({ error: "Email delivery is unavailable" }, { status: 503 });
    }
    const resend = new Resend(settings.apiKey);
    const { data, error: resendError } = await resend.emails.send({
      from: settings.from,
      replyTo: zodData.email,
      to: [config.email],
      subject: "Portfolio enquiry for Harsh Awasthi",
      react: EmailTemplate({
        fullName: zodData.fullName,
        email: zodData.email,
        message: zodData.message,
      }) as React.ReactElement,
    });

    if (resendError || !data?.id) {
      return Response.json({ error: "Failed to send email" }, { status: 500 });
    }

    return Response.json({ sent: true });
  } catch {
    return Response.json({ error: "Delivery unavailable" }, { status: 500 });
  }
}
