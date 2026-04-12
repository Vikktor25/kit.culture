import { SignJWT, jwtVerify } from 'jose';

// Get your secret key from process.env, or fallback to dev key
const secretKey = process.env.JWT_SECRET || 'super-secret-key-for-dev-only-change-me';
const key = new TextEncoder().encode(secretKey);

export async function signToken(payload: { userId: string }): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d') // Token valid for 7 days
    .sign(key);
}

export async function verifyToken(token: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(token, key);
    return payload;
  } catch (error) {
    return null;
  }
}
