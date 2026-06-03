import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";
import { formatKES } from "@/lib/utils";

export function ProductWidgetList({ title, mode }: { title: string; mode: "top" | "latest" | "rated" }) {
  const visible = [...products]
    .sort((a, b) => (mode === "rated" ? b.rating - a.rating : mode === "latest" ? b.id.localeCompare(a.id) : Number(b.isBestseller) - Number(a.isBestseller)))
    .slice(0, 3);

  return (
    <div>
      <h3 className="mb-4 text-lg font-black text-slate-950">{title}</h3>
      <div className="space-y-4">
        {visible.map((product) => (
          <Link key={product.id} href={`/product/${product.slug}`} className="grid grid-cols-[72px_1fr] gap-3">
            <Image src={product.images[0]} alt={product.name} width={72} height={72} className="rounded-md border object-contain p-2" />
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">{product.category}</p>
              <p className="line-clamp-2 text-sm font-bold text-slate-950">{product.name}</p>
              <p className="mt-1 text-sm font-black text-brand">{formatKES(product.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
