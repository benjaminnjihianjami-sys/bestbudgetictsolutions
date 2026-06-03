import { NextResponse } from "next/server";

const emails = new Set<string>();

export async function POST(request: Request) {
  const { email } = await request.json();
  if (!email || !String(email).includes("@")) {
    return NextResponse.json({ success: false, message: "Please enter a valid email." }, { status: 400 });
  }
  emails.add(String(email).toLowerCase());
  return NextResponse.json({ success: true, message: "Thanks for subscribing." });
}
