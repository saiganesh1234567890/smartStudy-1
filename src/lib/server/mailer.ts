import nodemailer from "nodemailer";

function getMailerConfig() {
  const host = process.env.EMAIL_HOST || "smtp.gmail.com";
  const port = Number(process.env.EMAIL_PORT || 465);
  const secure = process.env.EMAIL_SECURE ? process.env.EMAIL_SECURE === "true" : port === 465;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  const from = process.env.EMAIL_FROM || user;

  return {
    host,
    port,
    secure,
    user,
    pass,
    from
  };
}

export function isEmailConfigured() {
  const config = getMailerConfig();
  return Boolean(config.user && config.pass && config.from);
}

export async function sendEmail(input: {
  to: string;
  subject: string;
  html: string;
  text: string;
}) {
  const config = getMailerConfig();

  if (!config.user || !config.pass || !config.from) {
    throw new Error("Email transport is not configured. Missing EMAIL_USER, EMAIL_PASS, or EMAIL_FROM.");
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass
    }
  });

  return transporter.sendMail({
    from: config.from,
    to: input.to,
    subject: input.subject,
    html: input.html,
    text: input.text
  });
}
