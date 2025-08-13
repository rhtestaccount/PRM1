import nodemailer from 'nodemailer';

export function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error('SMTP env vars missing: set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS');
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });

  return transporter;
}

export async function sendSubmissionEmail(subject: string, html: string) {
  const transporter = getTransport();
  const from = process.env.EMAIL_FROM || 'no-reply@example.com';
  const to = process.env.EMAIL_TO;
  if (!to) throw new Error('EMAIL_TO missing');
  await transporter.sendMail({ from, to, subject, html });
}
