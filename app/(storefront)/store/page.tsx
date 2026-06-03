import { ProductCard } from "@/components/store/ProductCard";
import { Sidebar } from "@/components/store/Sidebar";
import { products } from "@/lib/data";
import type { CategorySlug } from "@/types";

export const metadata = {
  title: "Store",
};

export default function StorePage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const category = searchParams.category as CategorySlug | undefined;
  const brand = searchParams.brand;
  const minPrice = Number(searchParams.minPrice || 0);
  const maxPrice = Number(searchParams.maxPrice || 999999);
  const sort = searchParams.sort || "latest";

  const filtered = products
    .filter((product) => (category ? product.category === category : true))
    .filter((product) => (brand ? product.brand === brand : true))
    .filter((product) => product.price >= minPrice && product.price <= maxPrice)
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "bestseller") return Number(b.isBestseller) - Number(a.isBestseller);
      return b.id.localeCompare(a.id);
    });

  return (
    <section className="section-pad">
      <div className="container-page grid gap-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div>
          <div className="mb-5 flex flex-col justify-between gap-3 rounded-md border border-slate-200 p-4 md:flex-row md:items-center">
            <p className="text-sm text-slate-600">Showing 1-{filtered.length} of {filtered.length} results</p>
            <form>
              <select name="sort" defaultValue={sort} className="h-11 rounded-md border-slate-200 text-sm">
                <option value="latest">Latest</option>
                <option value="price-asc">Price Low-High</option>
                <option value="price-desc">Price High-Low</option>
                <option value="bestseller">Bestselling</option>
              </select>
            </form>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
