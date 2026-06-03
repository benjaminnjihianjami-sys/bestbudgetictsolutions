import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { checkoutRequestId: string } }) {
  return NextResponse.json({
    success: true,
    message: "Payment status polling endpoint scaffolded.",
    data: { checkoutRequestId: params.checkoutRequestId, status: "PENDING" },
  });
}
