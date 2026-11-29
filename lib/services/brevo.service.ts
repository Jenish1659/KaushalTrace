// Brevo (formerly Sendinblue) Transactional Email Delivery Service
// Brevo Account Reference: https://app.brevo.com/profile/information
// API Docs: https://developers.brevo.com/reference/sendtransacemail

export interface BrevoEmailPayload {
  toEmail: string;
  toName: string;
  artisanId?: string;
  occupation?: string;
  loginUrl?: string;
}

export class BrevoService {
  private static readonly API_URL = 'https://api.brevo.com/v3/smtp/email';

  /**
   * Dispatches a professional branded welcome and approval email to the artisan's registered Gmail.
   */
  static async sendAccountApprovedEmail(payload: BrevoEmailPayload): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const { toEmail, toName, artisanId = 'KT-ART-0000001', occupation = 'Carpenter', loginUrl = 'http://localhost:3000/login' } = payload;
    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL || 'admin@kaushaltrace.in';
    const senderName = process.env.BREVO_SENDER_NAME || 'Kaushal Trace';

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Account is Verified - KaushalTrace</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #FAF5ED; margin: 0; padding: 24px; color: #103B24; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid #E8DEC8; box-shadow: 0 4px 20px rgba(16, 59, 36, 0.06); }
    .header { background: #103B24; padding: 32px 24px; text-align: center; color: #ffffff; }
    .brand-title { font-size: 26px; font-weight: 800; letter-spacing: -0.5px; margin: 0; color: #ffffff; }
    .brand-sub { font-size: 13px; color: #CDE447; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }
    .content { padding: 32px 28px; }
    .badge { display: inline-block; background: #EDF5F0; color: #103B24; border: 1px solid #D5EADB; padding: 6px 14px; border-radius: 50px; font-size: 12px; font-weight: 700; margin-bottom: 16px; }
    .greeting { font-size: 20px; font-weight: 700; margin-bottom: 12px; color: #103B24; }
    .message { font-size: 14px; line-height: 1.6; color: #4D6354; margin-bottom: 24px; }
    .card { background: #FAF5ED; border: 1px solid #E8DEC8; border-radius: 14px; padding: 18px 20px; margin-bottom: 28px; }
    .card-row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 13px; }
    .card-row:last-child { margin-bottom: 0; }
    .card-label { color: #4D6354; font-weight: 500; }
    .card-val { color: #103B24; font-weight: 700; }
    .cta-button { display: block; text-align: center; background: #103B24; color: #ffffff !important; padding: 14px 28px; border-radius: 12px; font-size: 15px; font-weight: 700; text-decoration: none; box-shadow: 0 4px 12px rgba(16, 59, 36, 0.2); }
    .footer { background: #FAF5ED; padding: 20px 24px; text-align: center; font-size: 11px; color: #4D6354; border-top: 1px solid #E8DEC8; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="brand-title">KaushalTrace</h1>
      <div class="brand-sub">Artisan Verification & Skill Platform</div>
    </div>
    <div class="content">
      <div class="badge">✓ Official Account Approval</div>
      <div class="greeting">Welcome, ${toName}! 🎉</div>
      <p class="message">
        We are pleased to inform you that your artisan account has been <strong>successfully verified and approved</strong> by our admin team.
        Your Carpenter Dashboard, SkillTrace verification records, and client profile showcase are now fully unlocked and ready to use.
      </p>

      <div class="card">
        <div class="card-row">
          <span class="card-label">Artisan ID:</span>
          <span class="card-val">${artisanId}</span>
        </div>
        <div class="card-row">
          <span class="card-label">Registered Trade:</span>
          <span class="card-val">${occupation}</span>
        </div>
        <div class="card-row">
          <span class="card-label">Registered Gmail:</span>
          <span class="card-val">${toEmail}</span>
        </div>
        <div class="card-row">
          <span class="card-label">Account Status:</span>
          <span class="card-val" style="color: #166534;">✓ Active & Verified</span>
        </div>
      </div>

      <a href="${loginUrl}" class="cta-button" target="_blank">
        Login to Your Account →
      </a>

      <p class="message" style="margin-top: 24px; font-size: 12px; text-align: center;">
        If the button does not work, copy and paste this link into your browser: <br/>
        <a href="${loginUrl}" style="color: #C56317;">${loginUrl}</a>
      </p>
    </div>
    <div class="footer">
      KaushalTrace • Empowering India's Skilled Artisans with Dignity of Work<br/>
      Need support? Contact artisan helpline at +91 98000 00000 or email support@kaushaltrace.in
    </div>
  </div>
</body>
</html>
    `.trim();

    // If API Key is configured, make real REST call to Brevo
    if (apiKey && apiKey !== 'your_brevo_api_key_here') {
      try {
        const response = await fetch(this.API_URL, {
          method: 'POST',
          headers: {
            'accept': 'application/json',
            'api-key': apiKey,
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            sender: {
              name: senderName,
              email: senderEmail,
            },
            to: [
              {
                email: toEmail,
                name: toName,
              },
            ],
            subject: '🎉 Your KaushalTrace Account is Verified & Approved - Login Now',
            htmlContent,
          }),
        });

        const json = await response.json();
        if (response.ok) {
          console.log(`[BrevoService] Email successfully delivered via Brevo to ${toEmail}. MessageId: ${json.messageId}`);
          return { success: true, messageId: json.messageId };
        } else {
          console.warn(`[BrevoService] Brevo API responded with error:`, json);
          return { success: false, error: json.message || 'Brevo API call failed' };
        }
      } catch (err: any) {
        console.error(`[BrevoService] Failed to dispatch email via Brevo:`, err);
        return { success: false, error: err.message };
      }
    }

    // Graceful Fallback / Development Simulation
    console.log(`[BrevoService] Simulated Brevo dispatch to registered Gmail: ${toEmail}`);
    console.log(`[BrevoService] Subject: Your KaushalTrace Account is Verified & Approved`);
    console.log(`[BrevoService] To configure live Brevo sending, add BREVO_API_KEY from https://app.brevo.com/profile/information to .env.local`);
    
    return {
      success: true,
      messageId: `sim-brevo-${Date.now()}`,
    };
  }
}
