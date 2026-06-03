"use client";

import { Heart, Share2, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatKES } from "@/lib/utils";
import { useCart } from "@/store/cartStore";
import { useWishlist } from "@/store/wishlistStore";
import type { Product } from "@/types";

export function ProductInfo({ product }: { product: Product }) {
  const addItem = useCart((state) => state.addItem);
  const wishlist = useWishlist();

  return (
    <div>
      <Badge>{product.stock > 0 ? "In Stock" : "Out of Stock"}</Badge>
      <h1 className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">{product.name}</h1>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex text-brand-accent">
          {Array.from({ length: 5 }).map((_, index) => <Star key={index} className={index < Math.round(product.rating) ? "h-4 w-4 fill-current" : "h-4 w-4 text-slate-300"} />)}
        </div>
        <span className="text-sm text-slate-500">{product.reviewCount} reviews</span>
        <span className="text-sm text-slate-400">SKU: {product.sku}</span>
      </div>
      <div className="mt-5 flex items-end gap-3">
        <span className="text-3xl font-black text-brand">{formatKES(product.price)}</span>
        {product.comparePrice ? <del className="text-slate-400">{formatKES(product.comparePrice)}</del> : null}
      </div>
      <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Button onClick={() => addItem(product)}><ShoppingCart className="h-4 w-4" /> Add to Cart</Button>
        <Button variant="outline" onClick={() => wishlist.toggle(product.id)}><Heart className="h-4 w-4" /> Wishlist</Button>
        <Button variant="ghost"><Share2 className="h-4 w-4" /> Share</Button>
      </div>
    </div>
  );
}
