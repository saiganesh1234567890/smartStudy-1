import { buildWelcomeEmail } from "@/lib/server/email-templates";
import { isEmailConfigured, sendEmail } from "@/lib/server/mailer";
import { hasWelcomeEmailBeenSent, markWelcomeEmailSent } from "@/lib/server/welcome-email-store";

export async function sendWelcomeEmailOnce(input: { email?: string | null; name?: string | null }) {
  const email = input.email?.trim().toLowerCase();
  if (!email) {
    return;
  }

  if (!isEmailConfigured()) {
    console.warn("Welcome email skipped because SMTP is not configured.");
    return;
  }

  if (await hasWelcomeEmailBeenSent(email)) {
    return;
  }

  const message = buildWelcomeEmail({ name: input.name });

  try {
    await sendEmail({
      to: email,
      subject: message.subject,
      html: message.html,
      text: message.text
    });

    await markWelcomeEmailSent(email);
  } catch (error) {
    console.error("Failed to send SmartStudy welcome email", error);
  }
}
