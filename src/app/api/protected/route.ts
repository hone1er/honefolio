import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { site } from "~/content/site";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({
      content: "You are not signed in with Ethereum.",
    });
  }
  return NextResponse.json({
    title: "You're in",
    content: `The server checked your signature and let you through. Want this in your product? Email me at ${site.email}.`,
  });
}
