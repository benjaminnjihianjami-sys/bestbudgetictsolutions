import { CategoryShortcuts } from "@/components/home/CategoryShortcuts";
import { HeroBanner } from "@/components/home/HeroBanner";
import { HotDealBanner } from "@/components/home/HotDealBanner";
import { ProductTabsSlider } from "@/components/home/ProductTabsSlider";
import { ProductWidgetList } from "@/components/home/ProductWidgetList";
import { Newsletter } from "@/components/layout/Newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryShortcuts />
      <ProductTabsSlider />
      <HotDealBanner />
      <ProductTabsSlider title="Top Selling" bestseller />
      <section className="section-pad">
        <div className="container-page grid gap-8 md:grid-cols-3">
          <ProductWidgetList title="Top Selling" mode="top" />
          <ProductWidgetList title="Latest Products" mode="latest" />
          <ProductWidgetList title="Top Rated" mode="rated" />
        </div>
      </section>
      <Newsletter />
    </>
  );
}
