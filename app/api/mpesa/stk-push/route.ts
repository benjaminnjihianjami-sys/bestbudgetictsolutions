import { NextResponse } from "next/server";
import { stkPush } from "@/lib/mpesa";

export async function POST(request: Request) {
  try {
    const { phone, amount, orderId } = await request.json();
    const data = await stkPush(phone, amount, orderId);
    return NextResponse.json({ success: true, message: "Check your phone and enter your M-Pesa PIN.", data });
  } catch (error) {
    return NextResponse.json({ success: false, message: error instanceof Error ? error.message : "M-Pesa request failed" }, { status: 500 });
  }
}
