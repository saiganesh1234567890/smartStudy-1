function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function buildWelcomeEmail(input: { name?: string | null }) {
  const recipientName = input.name?.trim() || "there";
  const safeName = escapeHtml(recipientName);
  const subject = "Welcome to SmartStudy";
  const appUrl = process.env.NEXTAUTH_URL || "https://yourdomain.com";
  const logoUrl = process.env.EMAIL_LOGO_URL || `${appUrl}/smartstudy-logo.png`;

  const featureItems = [
    "AI-generated practice questions",
    "Personalized studying",
    "Fast progress tracking",
    "Smart review tools",
    "Clean and simple dashboard"
  ];

  const text = [
    `Welcome to SmartStudy, ${recipientName}!`,
    "",
    "You’re in. SmartStudy helps you practice smarter with:",
    ...featureItems.map((item) => `- ${item}`),
    "",
    `Start studying: ${appUrl}/testing`,
    "",
    "This email was sent because you signed in to SmartStudy."
  ].join("\n");

  const html = `
    <!doctype html>
    <html>
      <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${subject}</title>
      </head>
      <body style="margin:0;padding:0;background:#eef4ff;font-family:Arial,Helvetica,sans-serif;color:#10213f;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eef4ff;padding:32px 16px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;">
                <tr>
                  <td style="background:linear-gradient(135deg,#0f2b63 0%,#1b64ff 100%);border-radius:28px 28px 0 0;padding:32px 32px 24px;text-align:center;">
                    <img src="${logoUrl}" alt="SmartStudy logo" width="72" height="72" style="display:block;margin:0 auto 18px;border-radius:18px;" />
                    <div style="font-size:13px;letter-spacing:0.24em;text-transform:uppercase;color:#9fdbff;margin-bottom:12px;">SmartStudy</div>
                    <h1 style="margin:0;font-size:34px;line-height:1.18;color:#ffffff;font-weight:800;">Welcome to SmartStudy</h1>
                  </td>
                </tr>
                <tr>
                  <td style="background:#ffffff;border-radius:0 0 28px 28px;padding:34px 32px 32px;box-shadow:0 20px 45px rgba(15,43,99,0.12);">
                    <p style="margin:0 0 16px;font-size:18px;line-height:1.7;color:#21406e;">
                      Hi ${safeName}, you’re officially in. SmartStudy is built to help you study with more clarity, better structure, and a stronger daily rhythm.
                    </p>
                    <p style="margin:0 0 24px;font-size:15px;line-height:1.8;color:#4d658d;">
                      From AI-generated practice to cleaner review tools, everything is designed to help you move faster without losing depth.
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 24px;">
                      <tr>
                        <td style="padding:0;">
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                            <tr>
                              <td style="padding:0 0 12px;">
                                <div style="border:1px solid #dbe7ff;border-radius:18px;padding:16px 18px;background:#f8fbff;font-size:15px;line-height:1.6;color:#16335f;">AI-generated practice questions</div>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:0 0 12px;">
                                <div style="border:1px solid #dbe7ff;border-radius:18px;padding:16px 18px;background:#f8fbff;font-size:15px;line-height:1.6;color:#16335f;">Personalized studying</div>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:0 0 12px;">
                                <div style="border:1px solid #dbe7ff;border-radius:18px;padding:16px 18px;background:#f8fbff;font-size:15px;line-height:1.6;color:#16335f;">Fast progress tracking</div>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:0 0 12px;">
                                <div style="border:1px solid #dbe7ff;border-radius:18px;padding:16px 18px;background:#f8fbff;font-size:15px;line-height:1.6;color:#16335f;">Smart review tools</div>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:0;">
                                <div style="border:1px solid #dbe7ff;border-radius:18px;padding:16px 18px;background:#f8fbff;font-size:15px;line-height:1.6;color:#16335f;">Clean and simple dashboard</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                    <table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 auto 22px;">
                      <tr>
                        <td align="center" style="border-radius:999px;background:linear-gradient(135deg,#3075ff,#63b7ff);">
                          <a href="${appUrl}/testing" style="display:inline-block;padding:15px 28px;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">Start Studying</a>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:0;font-size:12px;line-height:1.7;color:#7b8fb3;text-align:center;">
                      This email was sent because you signed in to SmartStudy.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  return {
    subject,
    html,
    text
  };
}
