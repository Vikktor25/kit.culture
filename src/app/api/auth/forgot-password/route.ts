import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendResetEmail } from '@/lib/email';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });

    // For security reasons, don't confirm if the user exists or not to prevent email enumeration
    if (user) {
      // Generate standard random token
      const resetToken = crypto.randomBytes(32).toString('hex');
      // Token valid for 1 hour
      const resetTokenExpiry = new Date(Date.now() + 3600000); 

      await prisma.user.update({
        where: { id: user.id },
        data: {
          resetToken,
          resetTokenExpiry,
        }
      });

      // Send the email
      await sendResetEmail(user.email, resetToken);
    }

    return NextResponse.json({ message: "If an account with that email exists, we sent a password reset link." });
  } catch (error) {
    console.error("Forgot password API error:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
