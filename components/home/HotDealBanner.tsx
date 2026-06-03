"use client";

import Image from "next/image";
import Link from "next/link";
import { Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { activeOffer } from "@/lib/data";
import { formatKES } from "@/lib/utils";
import { useCountdown } from "@/hooks/useCountdown";

export function HotDealBanner() {
  const remaining = useCountdown(activeOffer.endsAt);

  return (
    <section id="hot-deals" className="bg-slate-950 py-14 text-white">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[420px_1fr]">
        <div className="relative min-h-80 rounded-md bg-white">
          <Image src="/hotdeal.png" alt={activeOffer.product.name} fill className="object-contain p-8" />
        </div>
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-black uppercase text-brand-accent"><Timer className="h-4 w-4" /> {activeOffer.title}</p>
          <h2 className="mt-3 text-3xl font-black md:text-5xl">{activeOffer.product.name}</h2>
          <p className="mt-4 max-w-2xl text-slate-300">{activeOffer.description}</p>
          <p className="mt-5 text-2xl font-black text-white">{formatKES(activeOffer.product.price)}</p>
          <div className="mt-7 grid max-w-lg grid-cols-4 gap-3">
            {Object.entries(remaining).map(([label, value]) => (
              <div key={label} className="rounded-md bg-white p-4 text-center text-slate-950">
                <p className="text-2xl font-black">{String(value).padStart(2, "0")}</p>
                <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
              </div>
            ))}
          </div>
          <Button className="mt-8" variant="accent"><Link href={`/product/${activeOffer.product.slug}`}>Shop Deal</Link></Button>
        </div>
      </div>
    </section>
  );
}
