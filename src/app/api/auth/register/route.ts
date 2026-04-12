import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, shippingAddress } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email, and password are required" }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json({ error: "User already exists with this email" }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user in database
    const user = await prisma.user.create({
      data: {
        name,
        email,
        hashedPassword,
        shippingAddress: shippingAddress || null,
      }
    });

    // Remove hashed password from response
    const { hashedPassword: _, ...userWithoutPassword } = user;

    return NextResponse.json({ message: "Registration successful", user: userWithoutPassword }, { status: 201 });
  } catch (error) {
    console.error("Registration API error:", error);
    return NextResponse.json({ error: "Failed to register user" }, { status: 500 });
  }
}
