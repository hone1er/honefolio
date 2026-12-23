import { encode } from "next-auth/jwt";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { generateNonce } from "siwe";
import { NONCE_COOKIE } from "~/server/auth";

const TEN_MINUTES = 60 * 10;

// Without this, Next.js runs the handler once at build time and serves everyone the same nonce.
export const dynamic = "force-dynamic";

export async function GET() {
  const nonce = generateNonce();
  const sealed = await encode({
    token: { nonce },
    secret: process.env.NEXTAUTH_SECRET ?? "",
    maxAge: TEN_MINUTES,
  });
  cookies().set(NONCE_COOKIE, sealed, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: TEN_MINUTES,
  });
  return NextResponse.json({ nonce });
}
