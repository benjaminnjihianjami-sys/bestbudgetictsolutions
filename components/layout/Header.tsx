"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Mail, MapPin, Phone, Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { useCart } from "@/store/cartStore";
import { useWishlist } from "@/store/wishlistStore";

export function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const cartCount = useCart((state) => state.count());
  const wishlistCount = useWishlist((state) => state.count());

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="bg-slate-950 text-xs text-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1"><Phone className="h-3.5 w-3.5 text-brand-accent" /> +254 700 000 000</span>
            <span className="inline-flex items-center gap-1"><Mail className="h-3.5 w-3.5 text-brand-accent" /> sales@bbicts.co.ke</span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-brand-accent" /> Nairobi, Kenya</span>
          </div>
          <div className="flex items-center gap-4">
            <span>KES</span>
            <Link href="/account" className="inline-flex items-center gap-1"><User className="h-3.5 w-3.5 text-brand-accent" /> My Account</Link>
          </div>
        </div>
      </div>
      <div className="container-page grid gap-4 py-3 md:grid-cols-[120px_1fr_auto] md:items-center">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="B.B.ICT.S" width={80} height={39} priority className="h-auto w-20 object-contain" />
        </Link>
        <form className="flex overflow-hidden rounded-md border border-slate-200 bg-white">
          <select aria-label="Category" className="hidden w-44 border-0 border-r border-slate-200 text-sm md:block">
            <option>All Categories</option>
            <option>Laptops</option>
            <option>Smartphones</option>
            <option>Cameras</option>
            <option>Accessories</option>
          </select>
          <input aria-label="Search" placeholder="Search products, brands, SKUs..." className="min-h-11 flex-1 border-0 px-3 text-sm outline-none" />
          <Button className="rounded-none" aria-label="Search products"><Search className="h-4 w-4" /> Search</Button>
        </form>
        <div className="flex items-center justify-end gap-2">
          <Link href="/favourites" className="relative inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-slate-100" aria-label="Favourites">
            <Heart className="h-5 w-5" />
            <span className="absolute right-1 top-1 rounded-full bg-brand-accent px-1.5 text-[10px] font-bold text-white">{wishlistCount}</span>
          </Link>
          <button className="relative inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-slate-100" onClick={() => setCartOpen(true)} aria-label="Open cart">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute right-1 top-1 rounded-full bg-brand-accent px-1.5 text-[10px] font-bold text-white">{cartCount}</span>
          </button>
        </div>
      </div>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
