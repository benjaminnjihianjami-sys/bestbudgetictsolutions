import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";

export function CategoryShortcuts() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-5 md:grid-cols-3">
        {categories.slice(0, 3).map((category) => (
          <Link key={category.slug} href={`/store?category=${category.slug}`} className="group relative min-h-48 overflow-hidden rounded-md bg-brand">
            <Image src={category.image} alt={category.name} fill className="object-contain p-6 opacity-80 transition group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/85 to-transparent" />
            <div className="absolute left-6 top-6 text-white">
              <h3 className="text-2xl font-black">{category.name}</h3>
              <p className="mt-3 text-sm font-bold uppercase">Shop now</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
