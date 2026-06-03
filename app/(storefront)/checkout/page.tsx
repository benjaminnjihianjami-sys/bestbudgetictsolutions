import { BillingForm } from "@/components/checkout/BillingForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";

export const metadata = {
  title: "Checkout",
};

export default function CheckoutPage() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <h1 className="mb-6 text-3xl font-black text-slate-950">Checkout</h1>
        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
          <BillingForm />
          <OrderSummary />
        </div>
      </div>
    </section>
  );
}
