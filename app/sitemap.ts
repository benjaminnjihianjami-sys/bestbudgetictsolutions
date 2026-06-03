import type { MetadataRoute } from "next";
import { products } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/store`, lastModified: new Date() },
    ...products.map((product) => ({ url: `${baseUrl}/product/${product.slug}`, lastModified: new Date() })),
  ];
}
