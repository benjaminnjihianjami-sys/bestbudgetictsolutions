import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const { amount, orderId } = await request.json();
    const intent = await stripe.paymentIntents.create({
      amount: Math.round(Number(amount) * 100),
      currency: "kes",
      metadata: { orderId },
      automatic_payment_methods: { enabled: true },
    });
    return NextResponse.json({ success: true, message: "Payment intent created.", data: { clientSecret: intent.client_secret } });
  } catch (error) {
    return NextResponse.json({ success: false, message: error instanceof Error ? error.message : "Stripe payment failed" }, { status: 500 });
  }
}
