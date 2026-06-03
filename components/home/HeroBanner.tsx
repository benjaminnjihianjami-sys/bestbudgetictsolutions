"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Laptop, ShieldCheck, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/lib/data";
import { formatKES } from "@/lib/utils";

const heroProducts = products.filter((product) => product.isFeatured).slice(0, 4);

export function HeroBanner() {
  const [active, setActive] = useState(0);
  const current = heroProducts[active];

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((index) => (index + 1) % heroProducts.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const services = useMemo(
    () => [
      { icon: Truck, title: "Fast Nairobi Delivery", body: "Same-day dispatch on selected ICT items" },
      { icon: ShieldCheck, title: "Trusted Tech Deals", body: "Warranty-ready devices and accessories" },
    ],
    [],
  );

  return (
    <section className="bg-slate-100 py-3">
      <div className="container-page grid gap-3 lg:grid-cols-[220px_minmax(0,1fr)_220px]">
        <aside className="hidden h-[360px] rounded-md bg-white p-3 shadow-sm lg:block">
          <h2 className="mb-2 px-2 text-sm font-black text-slate-950">Shop Categories</h2>
          <div className="space-y-1">
            {categories.map((category) => (
              <Link key={category.slug} href={`/store?category=${category.slug}`} className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand">
                <span>{category.name}</span>
                <span className="text-xs text-slate-400">{category.count}</span>
              </Link>
            ))}
          </div>
        </aside>

        <div className="relative min-h-[460px] overflow-hidden rounded-md bg-white shadow-soft sm:min-h-[500px] md:min-h-[360px] lg:h-[360px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(0,86,214,0.16),transparent_34%),linear-gradient(135deg,#ffffff_0%,#eff6ff_100%)]" />
          <div className="relative grid h-full gap-3 p-4 md:grid-cols-[1fr_300px] md:p-6 lg:grid-cols-[minmax(0,1fr)_310px]">
            <div className="flex min-h-0 flex-col justify-center md:order-1">
              <div>
                <p className="text-xs font-black uppercase tracking-wide text-brand-accent">B.B.ICT.S Tech Week</p>
                <h1 className="mt-2 max-w-xl text-2xl font-black leading-tight text-slate-950 md:text-4xl lg:text-[42px]">{current.name}</h1>
              </div>
              <div className="relative mt-3 min-h-44 md:hidden">
                <Image src={current.images[0]} alt={current.name} fill priority className="object-contain" />
              </div>
              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">{current.description}</p>
              <div className="mt-3 flex flex-wrap items-end gap-3 md:mt-4">
                <span className="text-2xl font-black text-brand md:text-3xl">{formatKES(current.price)}</span>
                {current.comparePrice ? <del className="text-sm text-slate-400">{formatKES(current.comparePrice)}</del> : null}
              </div>
              <div className="mt-4 flex flex-wrap gap-3 md:mt-5">
                <Button><Link href={`/product/${current.slug}`}>Shop Deal</Link></Button>
                <Button variant="outline"><Link href="/store">See More Deals</Link></Button>
              </div>
            </div>
            <div className="relative hidden min-h-0 md:order-2 md:block">
              <Image src={current.images[0]} alt={current.name} fill priority className="object-contain" />
            </div>
          </div>

          <div className="absolute bottom-3 left-4 flex gap-2">
            {heroProducts.map((product, index) => (
              <button
                key={product.id}
                aria-label={`Show ${product.name}`}
                onClick={() => setActive(index)}
                className={active === index ? "h-2.5 w-8 rounded-full bg-brand" : "h-2.5 w-2.5 rounded-full bg-slate-300"}
              />
            ))}
          </div>
          <button aria-label="Previous slide" className="absolute left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow md:flex" onClick={() => setActive((active - 1 + heroProducts.length) % heroProducts.length)}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button aria-label="Next slide" className="absolute right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow md:flex" onClick={() => setActive((active + 1) % heroProducts.length)}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <aside className="grid h-full gap-3 sm:grid-cols-3 lg:h-[360px] lg:grid-cols-1 lg:grid-rows-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="flex h-28 min-h-0 flex-col justify-center rounded-md bg-white p-4 shadow-sm lg:h-full">
                <Icon className="h-5 w-5 shrink-0 text-brand" />
                <p className="mt-2 text-base font-black leading-tight text-slate-950">{service.title}</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">{service.body}</p>
              </div>
            );
          })}
          <Link href="/store?category=laptops" className="flex h-28 min-h-0 flex-col justify-center rounded-md bg-brand p-4 text-white shadow-sm lg:h-full">
            <Laptop className="h-5 w-5 shrink-0" />
            <p className="mt-2 text-base font-black leading-tight">Laptop Deals</p>
            <p className="mt-1 text-xs leading-5 text-white/80">Business-ready picks</p>
          </Link>
        </aside>
      </div>
    </section>
  );
}
