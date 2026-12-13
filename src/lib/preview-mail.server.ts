import nodemailer from "nodemailer";
import process from "node:process";

type Inquiry = { name: string; phone: string; email: string; message: string };

export function mailStatus() {
  const keys = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "SMTP_FROM", "CONTACT_TO"];
  const port = Number(process.env.SMTP_PORT);
  return {
    preview: process.env.VERCEL_ENV === "preview",
    configured: keys.every(k => !!process.env[k]?.trim()) && Number.isInteger(port) && port > 0 && port <= 65535,
  };
}

export async function sendPreviewInquiry(data: Inquiry) {
  if (!mailStatus().preview || !mailStatus().configured) throw new Error("Preview mail unavailable");
  const port = Number(process.env.SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    tls: { rejectUnauthorized: true, minVersion: "TLSv1.2" },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_TO,
      subject: "[TEST ONLY] SPICIA website preview inquiry",
      text: ["TEST ONLY — no reservation or order.", "Name: " + data.name, "Phone: " + data.phone, "Email: " + data.email, "", data.message].join("\n"),
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (!info.accepted?.length || info.rejected?.length) throw new Error("SMTP recipient not accepted");
  } finally {
    transporter.close();
  }
}
