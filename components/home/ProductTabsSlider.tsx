"use client";

import { useState } from "react";
import { products } from "@/lib/data";
import type { CategorySlug } from "@/types";
import { ProductCard } from "@/components/store/ProductCard";

const tabs: { label: string; value: CategorySlug | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Laptops", value: "laptops" },
  { label: "Smartphones", value: "smartphones" },
  { label: "Cameras", value: "cameras" },
  { label: "Accessories", value: "accessories" },
];

export function ProductTabsSlider({ title = "New Products", bestseller = false }: { title?: string; bestseller?: boolean }) {
  const [active, setActive] = useState<CategorySlug | "all">("all");
  const visible = products
    .filter((product) => (active === "all" ? true : product.category === active))
    .filter((product) => (bestseller ? product.isBestseller : true))
    .slice(0, 8);

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="text-2xl font-black text-slate-950">{title}</h2>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button key={tab.value} className={active === tab.value ? "rounded-md bg-brand px-4 py-2 text-sm font-bold text-white" : "rounded-md bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700"} onClick={() => setActive(tab.value)}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}
