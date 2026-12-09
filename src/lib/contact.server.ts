import nodemailer from "nodemailer";
import { z } from "zod";

const MAILBOX = "info@mario-handwerker.com";

const schema = z
  .object({
    name: z.string().trim().min(2).max(50),
    email: z.string().trim().max(254).email(),
    phone: z
      .string()
      .trim()
      .max(40)
      .regex(/^[\d\s+()-]*$/)
      .optional(),
    message: z.string().trim().min(10).max(1000),
    website: z.string().max(0).optional(),
  })
  .strict();

const attempts: number[] = [];
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 16384;

function json(status: number, message: string) {
  return Response.json(
    { success: status === 200, message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}

export async function handleContact(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return json(405, "Methode nicht erlaubt.");
  }

  const allowedOrigin = process.env.CONTACT_ALLOWED_ORIGIN;

  if (!allowedOrigin || request.headers.get("origin") !== allowedOrigin) {
    return json(403, "Anfrage nicht erlaubt.");
  }

  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.split(";")[0].trim() !== "application/json") {
    return json(415, "Ungueltiges Datenformat.");
  }

  const now = Date.now();

  while (attempts.length && attempts[0] <= now - WINDOW_MS) {
    attempts.shift();
  }

  if (attempts.length >= MAX_REQUESTS) {
    return json(429, "Zu viele Anfragen. Bitte warten Sie kurz.");
  }

  attempts.push(now);

  const reader = request.body?.getReader();

  if (!reader) {
    return json(400, "Keine Daten erhalten.");
  }

  const decoder = new TextDecoder();
  let body = "";
  let size = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      size += value.byteLength;

      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return json(413, "Anfrage zu gross.");
      }

      body += decoder.decode(value, { stream: true });
    }

    body += decoder.decode();
  } catch {
    return json(400, "Ungueltige Anfrage.");
  } finally {
    reader.releaseLock();
  }

  let payload: unknown;

  try {
    payload = JSON.parse(body);
  } catch {
    return json(400, "Ungueltige Anfrage.");
  }

  const parsed = schema.safeParse(payload);

  if (!parsed.success) {
    return json(400, "Bitte pruefen Sie Ihre Angaben.");
  }

  const password = process.env.SMTP_PASS;

  if (!password) {
    return json(503, "E-Mail-Dienst nicht verfuegbar.");
  }

  const data = parsed.data;

  const transporter = nodemailer.createTransport({
    host: "smtp.hostinger.com",
    port: 465,
    secure: true,
    auth: {
      user: MAILBOX,
      pass: password,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 15000,
  });

  try {
    const result = await transporter.sendMail({
      from: {
        name: "Mario Handwerker",
        address: MAILBOX,
      },
      to: MAILBOX,
      replyTo: { address: data.email },
      subject: "Neue Kontaktanfrage - Mario Handwerker",
      text: [
        "Neue Kontaktanfrage ueber die Website",
        "",
        `Name: ${data.name}`,
        `E-Mail: ${data.email}`,
        `Telefon: ${data.phone || "Nicht angegeben"}`,
        "",
        "Nachricht:",
        data.message,
      ].join("\n"),
      disableFileAccess: true,
      disableUrlAccess: true,
    });

    if (!result.accepted.length || result.rejected.length) {
      return json(502, "E-Mail-Versand fehlgeschlagen.");
    }

    return json(200, "Anfrage erfolgreich gesendet.");
  } catch {
    console.error("[contact] SMTP-Versand fehlgeschlagen");

    return json(502, "E-Mail-Versand fehlgeschlagen.");
  } finally {
    transporter.close();
  }
}
