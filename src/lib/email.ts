import nodemailer from 'nodemailer';

export async function sendResetEmail(email: string, resetToken: string) {
  // During local development without SMTP, use ethereal email for testing
  let transporter;
  
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    console.log("No SMTP details found, using Ethereal Email test account.");
    // Create a testing account on the fly
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false, 
      auth: {
        user: testAccount.user, 
        pass: testAccount.pass, 
      },
    });
  }

  // Ensure you use absolute URL for link
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const resetLink = `${appUrl}/reset-password?token=${resetToken}`;

  const info = await transporter.sendMail({
    from: '"Kit Culture" <noreply@kit-culture.com>',
    to: email,
    subject: "Reset your password",
    text: `You requested a password reset. Please click on the following link or paste it in your browser: ${resetLink}`,
    html: `<p>You requested a password reset.</p><p><a href="${resetLink}">Click here to reset your password</a></p>`
  });

  console.log("Message sent: %s", info.messageId);
  // Preview only available when sending through an Ethereal account
  const previewUrl = nodemailer.getTestMessageUrl(info);
  if (previewUrl) {
    console.log("Preview URL: %s", previewUrl);
  }
}
