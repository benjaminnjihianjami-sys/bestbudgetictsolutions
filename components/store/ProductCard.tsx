"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatKES } from "@/lib/utils";
import { useCart } from "@/store/cartStore";
import { useWishlist } from "@/store/wishlistStore";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((state) => state.addItem);
  const wishlist = useWishlist();

  return (
    <article className="group rounded-md border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-md bg-slate-50">
        {product.comparePrice ? <Badge className="absolute left-3 top-3 bg-brand-accent text-white">Sale</Badge> : null}
        <Image src={product.images[0]} alt={product.name} width={320} height={320} className="h-full w-full object-contain p-5 transition group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-3 flex translate-y-3 justify-center gap-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <Link href={`/product/${product.slug}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow" aria-label="Quick view">
            <Eye className="h-4 w-4" />
          </Link>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow" aria-label="Toggle wishlist" onClick={() => wishlist.toggle(product.id)}>
            <Heart className={wishlist.has(product.id) ? "h-4 w-4 fill-brand-accent text-brand-accent" : "h-4 w-4"} />
          </button>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-xs font-bold uppercase text-slate-400">{product.category}</p>
        <Link href={`/product/${product.slug}`} className="mt-1 block min-h-12 font-bold leading-snug text-slate-950 hover:text-brand">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center gap-1 text-brand-accent">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className={index < Math.round(product.rating) ? "h-4 w-4 fill-current" : "h-4 w-4 text-slate-300"} />
          ))}
          <span className="ml-1 text-xs text-slate-500">({product.reviewCount})</span>
        </div>
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <span className="text-lg font-black text-brand">{formatKES(product.price)}</span>
          {product.comparePrice ? <del className="text-sm text-slate-400">{formatKES(product.comparePrice)}</del> : null}
        </div>
        <Button className="mt-4 w-full" onClick={() => addItem(product)}>
          <ShoppingCart className="h-4 w-4" /> Add to Cart
        </Button>
      </div>
    </article>
  );
}
