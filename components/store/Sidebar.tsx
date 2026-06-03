"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { categories, products } from "@/lib/data";

export function Sidebar() {
  const router = useRouter();
  const params = useSearchParams();
  const brands = Array.from(new Set(products.map((product) => product.brand)));

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.push(`/store?${next.toString()}`);
  }

  return (
    <aside className="space-y-8">
      <section>
        <h2 className="mb-3 font-black text-slate-950">Categories</h2>
        <div className="space-y-2">
          {categories.map((category) => (
            <button key={category.slug} onClick={() => setParam("category", category.slug)} className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-slate-100">
              <span>{category.name}</span>
              <span className="rounded-full bg-slate-100 px-2 text-xs">{category.count}</span>
            </button>
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-4 font-black text-slate-950">Price</h2>
        <Slider range min={0} max={150000} step={1000} defaultValue={[0, 150000]} onChange={(value) => Array.isArray(value) && (setParam("minPrice", String(value[0])), setParam("maxPrice", String(value[1])))} />
      </section>
      <section>
        <h2 className="mb-3 font-black text-slate-950">Brand</h2>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2 text-sm">
              <input type="checkbox" onChange={(event) => setParam("brand", event.target.checked ? brand : "")} />
              {brand}
            </label>
          ))}
        </div>
      </section>
    </aside>
  );
}
