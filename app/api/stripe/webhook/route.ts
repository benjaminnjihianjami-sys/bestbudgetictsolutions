import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.text();
  return NextResponse.json({ success: true, message: "Stripe webhook received.", data: { bytes: body.length } });
}
