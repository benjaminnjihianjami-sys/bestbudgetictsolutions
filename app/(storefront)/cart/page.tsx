"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatKES } from "@/lib/utils";
import { useCart } from "@/store/cartStore";

export default function CartPage() {
  const { items, total, updateQty, removeItem } = useCart();

  return (
    <section className="section-pad">
      <div className="container-page">
        <h1 className="mb-6 text-3xl font-black text-slate-950">Shopping Cart</h1>
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="rounded-md border border-slate-200">
            {items.length === 0 ? (
              <p className="p-6 text-slate-600">Your cart is empty.</p>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="grid gap-4 border-b p-4 md:grid-cols-[96px_1fr_120px_44px] md:items-center">
                  <Image src={item.product.images[0]} alt={item.product.name} width={96} height={96} className="rounded-md border object-contain p-2" />
                  <div>
                    <Link href={`/product/${item.product.slug}`} className="font-bold hover:text-brand">{item.product.name}</Link>
                    <p className="text-sm text-slate-500">{formatKES(item.product.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="h-9 w-9 rounded border" onClick={() => updateQty(item.product.id, item.qty - 1)}>-</button>
                    <span className="min-w-8 text-center">{item.qty}</span>
                    <button className="h-9 w-9 rounded border" onClick={() => updateQty(item.product.id, item.qty + 1)}>+</button>
                  </div>
                  <button className="h-11 w-11 rounded-md hover:bg-red-50 hover:text-brand-accent" onClick={() => removeItem(item.product.id)} aria-label="Remove">
                    <Trash2 className="mx-auto h-5 w-5" />
                  </button>
                </div>
              ))
            )}
          </div>
          <aside className="h-fit rounded-md border border-slate-200 p-5">
            <h2 className="text-xl font-black">Order Summary</h2>
            <div className="mt-5 space-y-3 text-sm">
              <p className="flex justify-between"><span>Subtotal</span><span>{formatKES(total())}</span></p>
              <p className="flex justify-between"><span>Shipping</span><span>Free</span></p>
              <p className="flex justify-between border-t pt-3 text-lg font-black"><span>Total</span><span>{formatKES(total())}</span></p>
            </div>
            <Button className="mt-5 w-full"><Link href="/checkout">Proceed to Checkout</Link></Button>
          </aside>
        </div>
      </div>
    </section>
  );
}
