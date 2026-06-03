"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Search, ShoppingCart, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { useCart } from "@/store/cartStore";

export function Navigation() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cartCount = useCart((state) => state.count());
  const visibleCartCount = mounted ? cartCount : 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="container-page flex min-h-[62px] items-center gap-3 py-2">
        <Link href="/" className="flex shrink-0 items-center" aria-label="B.B.ICT.S home">
          <Image src="/logo.png" alt="B.B.ICT.S" width={76} height={37} priority className="h-auto w-20 object-contain" />
        </Link>

        <form className="mx-1 flex h-10 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200 focus-within:bg-white focus-within:ring-brand/40">
          <label className="flex flex-1 items-center gap-2 px-3">
            <Search className="h-4 w-4 shrink-0 text-slate-500" />
            <input
              aria-label="Search products, brands and categories"
              placeholder="Search products, brands and categories"
              className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-sm outline-none placeholder:text-slate-500 focus:ring-0"
            />
          </label>
          <Button className="h-10 rounded-full rounded-l-none bg-brand-accent px-4 hover:bg-red-700" aria-label="Search products">
            Search
          </Button>
        </form>

        <nav className="hidden shrink-0 items-center gap-1 md:flex" aria-label="User actions">
          <Link href="/account" className="inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100">
            <User className="h-4 w-4" />
            Account
            <ChevronDown className="h-4 w-4" />
          </Link>
          <button
            className="relative inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100"
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
          >
            <ShoppingCart className="h-4 w-4" />
            Cart
            {visibleCartCount > 0 ? (
              <span className="absolute -right-1 top-1 rounded-full bg-brand-accent px-1.5 text-[10px] font-black leading-4 text-white">
                {visibleCartCount}
              </span>
            ) : null}
          </button>
        </nav>

        <button
          className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-slate-800 hover:bg-slate-100 md:hidden"
          onClick={() => setCartOpen(true)}
          aria-label="Open cart"
        >
          <ShoppingCart className="h-5 w-5" />
          {visibleCartCount > 0 ? (
            <span className="absolute right-1 top-1 rounded-full bg-brand-accent px-1.5 text-[10px] font-black leading-4 text-white">
              {visibleCartCount}
            </span>
          ) : null}
        </button>
      </div>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
