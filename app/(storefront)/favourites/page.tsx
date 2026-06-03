"use client";

import Link from "next/link";
import { ProductCard } from "@/components/store/ProductCard";
import { products } from "@/lib/data";
import { useWishlist } from "@/store/wishlistStore";

export default function FavouritesPage() {
  const productIds = useWishlist((state) => state.productIds);
  const favourites = products.filter((product) => productIds.includes(product.id));

  return (
    <section className="section-pad">
      <div className="container-page">
        <h1 className="text-3xl font-black text-slate-950">Favourites</h1>
        {favourites.length ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {favourites.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="mt-6 rounded-md border border-slate-200 bg-white p-6 text-slate-600">
            <p>No favourites yet.</p>
            <Link href="/store" className="mt-3 inline-block font-bold text-brand">Browse products</Link>
          </div>
        )}
      </div>
    </section>
  );
}
