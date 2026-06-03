"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { formatKES } from "@/lib/utils";
import { useCart } from "@/store/cartStore";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQty, total } = useCart();
  const visibleItems = mounted ? items : [];
  const visibleTotal = mounted ? total() : 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={open ? "fixed inset-0 z-50" : "pointer-events-none fixed inset-0 z-50"}>
      <div className={open ? "absolute inset-0 bg-slate-950/40 opacity-100" : "absolute inset-0 bg-slate-950/40 opacity-0"} onClick={onClose} />
      <aside
        className={
          open
            ? "absolute right-0 top-0 h-full w-full max-w-md translate-x-0 bg-white shadow-2xl transition"
            : "absolute right-0 top-0 h-full w-full max-w-md translate-x-full bg-white shadow-2xl transition"
        }
      >
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="flex items-center gap-2 font-bold text-slate-950">
            <ShoppingCart className="h-5 w-5 text-brand" />
            Cart
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close cart">
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="max-h-[calc(100vh-180px)] overflow-y-auto px-5 py-4">
          {visibleItems.length === 0 ? (
            <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-600">Your cart is empty.</p>
          ) : (
            <div className="space-y-4">
              {visibleItems.map((item) => (
                <div key={item.product.id} className="grid grid-cols-[72px_1fr_auto] gap-3">
                  <Image src={item.product.images[0]} alt={item.product.name} width={72} height={72} className="rounded-md border object-contain" />
                  <div>
                    <p className="text-sm font-semibold leading-snug">{item.product.name}</p>
                    <p className="text-sm text-brand">{formatKES(item.product.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button className="h-8 w-8 rounded border" onClick={() => updateQty(item.product.id, item.qty - 1)}>-</button>
                      <span className="min-w-8 text-center text-sm">{item.qty}</span>
                      <button className="h-8 w-8 rounded border" onClick={() => updateQty(item.product.id, item.qty + 1)}>+</button>
                    </div>
                  </div>
                  <button aria-label="Remove item" onClick={() => removeItem(item.product.id)} className="h-9 w-9 rounded text-slate-400 hover:bg-red-50 hover:text-brand-accent">
                    <Trash2 className="mx-auto h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t bg-white p-5">
          <div className="mb-4 flex items-center justify-between font-bold">
            <span>Total</span>
            <span>{formatKES(visibleTotal)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={onClose}>
              <Link href="/cart">View Cart</Link>
            </Button>
            <Button onClick={onClose}>
              <Link href="/checkout">Checkout</Link>
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
