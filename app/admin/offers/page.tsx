import { ProductForm } from "@/components/admin/ProductForm";

export default function AdminOffersPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-black text-slate-950">Offers / Hot Deals</h1>
      <div className="rounded-md border border-slate-200 bg-white p-5">
        <p className="mb-4 text-sm text-slate-600">Create active countdown offers linked to products. This placeholder form is ready to connect to the Offer table.</p>
        <ProductForm />
      </div>
    </div>
  );
}
