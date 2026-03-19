/**
 * EMAIL NOTIFICATION SERVICE
 *
 * PRD Section 13: "Email notifications — system updates, draw results, winner alerts"
 *
 * Uses Supabase's built-in email features for auth emails.
 * For custom notifications (draw results, winner alerts), we use
 * a simple email sending approach.
 *
 * In production, you'd integrate Resend, SendGrid, or similar.
 * For now, this logs emails and provides the structure.
 */

interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

// Email templates
export function welcomeEmail(name: string): Omit<EmailPayload, "to"> {
  return {
    subject: "Welcome to GolfGives!",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #22c55e;">Welcome to GolfGives, ${name}!</h1>
        <p>You've joined a community that plays golf, wins prizes, and gives back.</p>
        <h2>Next Steps:</h2>
        <ol>
          <li>Subscribe to a monthly or yearly plan</li>
          <li>Enter your 5 latest Stableford scores</li>
          <li>Choose a charity to support</li>
          <li>Wait for the monthly draw!</li>
        </ol>
        <p>Good luck and happy golfing!</p>
        <p style="color: #666;">— The GolfGives Team</p>
      </div>
    `,
  };
}

export function drawResultsEmail(
  name: string,
  month: string,
  drawnNumbers: number[],
  matchCount: number,
  prizeAmount?: number
): Omit<EmailPayload, "to"> {
  const isWinner = matchCount >= 3;

  return {
    subject: isWinner
      ? `You won in the ${month} GolfGives draw!`
      : `${month} GolfGives Draw Results`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #22c55e;">${month} Draw Results</h1>
        <p>Hi ${name},</p>
        <p>The winning numbers for ${month} are:</p>
        <div style="display: flex; gap: 8px; margin: 16px 0;">
          ${drawnNumbers.map((n) => `<span style="display: inline-block; width: 40px; height: 40px; line-height: 40px; text-align: center; background: #f59e0b; color: #000; border-radius: 50%; font-weight: bold;">${n}</span>`).join("")}
        </div>
        ${
          isWinner
            ? `
          <div style="background: #22c55e20; border: 1px solid #22c55e40; padding: 16px; border-radius: 8px; margin: 16px 0;">
            <h2 style="color: #22c55e; margin: 0;">Congratulations! ${matchCount}-Number Match!</h2>
            ${prizeAmount ? `<p style="font-size: 24px; font-weight: bold; color: #22c55e;">Prize: $${prizeAmount.toLocaleString()}</p>` : ""}
            <p>Please upload your score proof on the dashboard to verify your win.</p>
          </div>
        `
            : `<p>You matched ${matchCount} number${matchCount !== 1 ? "s" : ""}. Need 3+ to win. Better luck next month!</p>`
        }
        <p style="color: #666;">— The GolfGives Team</p>
      </div>
    `,
  };
}

export function winnerVerifiedEmail(
  name: string,
  prizeAmount: number,
  status: "approved" | "rejected"
): Omit<EmailPayload, "to"> {
  return {
    subject:
      status === "approved"
        ? "Your GolfGives win has been verified!"
        : "GolfGives win verification update",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: ${status === "approved" ? "#22c55e" : "#ef4444"};">
          ${status === "approved" ? "Win Verified!" : "Verification Update"}
        </h1>
        <p>Hi ${name},</p>
        ${
          status === "approved"
            ? `
          <p>Your prize of <strong>$${prizeAmount.toLocaleString()}</strong> has been verified and approved!</p>
          <p>Payment will be processed shortly.</p>
        `
            : `
          <p>Unfortunately, your submission could not be verified at this time.</p>
          <p>Please contact support if you believe this is an error.</p>
        `
        }
        <p style="color: #666;">— The GolfGives Team</p>
      </div>
    `,
  };
}

/**
 * Send an email notification.
 * In production, replace this with Resend/SendGrid/SES.
 * For now, logs the email for demo purposes.
 */
export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  // TODO: Replace with actual email service (Resend, SendGrid, etc.)
  // Example with Resend:
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({ from: 'GolfGives <noreply@golfgives.com>', ...payload });

  console.log("📧 EMAIL NOTIFICATION:");
  console.log(`  To: ${payload.to}`);
  console.log(`  Subject: ${payload.subject}`);
  console.log(`  (Email logged — integrate Resend/SendGrid for production)`);

  return true;
}
