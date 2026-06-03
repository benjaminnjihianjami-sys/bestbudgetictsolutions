"use client";

import Image from "next/image";
import { useState } from "react";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

export function ProductImageGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="grid gap-4 md:grid-cols-[96px_1fr]">
      <div className="flex gap-3 md:flex-col">
        {images.map((image) => (
          <button key={image} className={active === image ? "aspect-square rounded-md border-2 border-brand p-2" : "aspect-square rounded-md border border-slate-200 p-2"} onClick={() => setActive(image)}>
            <Image src={image} alt={name} width={96} height={96} className="h-full w-full object-contain" />
          </button>
        ))}
      </div>
      <div className="flex aspect-square items-center justify-center rounded-md border border-slate-200 bg-slate-50">
        <Zoom>
          <Image src={active} alt={name} width={620} height={620} className="h-full w-full object-contain p-8" />
        </Zoom>
      </div>
    </div>
  );
}
