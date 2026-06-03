"use client";

import Image from "next/image";
import { formatKES } from "@/lib/utils";
import { useCart } from "@/store/cartStore";
import { MpesaPayment } from "@/components/checkout/MpesaPayment";

export function OrderSummary() {
  const { items, total } = useCart();

  return (
    <aside className="h-fit rounded-md border border-slate-200 p-5">
      <h2 className="text-xl font-black">Your Order</h2>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item.product.id} className="grid grid-cols-[56px_1fr_auto] gap-3 text-sm">
            <Image src={item.product.images[0]} alt={item.product.name} width={56} height={56} className="rounded border object-contain p-1" />
            <span>{item.product.name} x {item.qty}</span>
            <strong>{formatKES(item.product.price * item.qty)}</strong>
          </div>
        ))}
      </div>
      <div className="mt-5 space-y-2 border-t pt-4 text-sm">
        <p className="flex justify-between"><span>Subtotal</span><span>{formatKES(total())}</span></p>
        <p className="flex justify-between"><span>Shipping</span><span>Free</span></p>
        <p className="flex justify-between text-lg font-black"><span>Total</span><span>{formatKES(total())}</span></p>
      </div>
      <div className="mt-6">
        <h3 className="mb-3 font-black">M-Pesa STK Push</h3>
        <MpesaPayment amount={Math.round(total())} />
      </div>
      <div className="mt-6 rounded-md bg-slate-50 p-4 text-sm text-slate-600">
        Stripe PaymentElement and cash-on-delivery state are scaffolded for activation after live keys are added.
      </div>
    </aside>
  );
}
