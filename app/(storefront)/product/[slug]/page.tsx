import { notFound } from "next/navigation";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ProductTabsSlider } from "@/components/home/ProductTabsSlider";
import { getProductBySlug, products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  return { title: product?.name || "Product", description: product?.description, openGraph: { images: product?.images || [] } };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <>
      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <ProductImageGallery images={product.images} name={product.name} />
          <ProductInfo product={product} />
        </div>
      </section>
      <ProductTabs product={product} />
      <ProductTabsSlider title="Related Products" />
    </>
  );
}
