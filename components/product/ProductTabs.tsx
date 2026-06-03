import type { Product } from "@/types";

export function ProductTabs({ product }: { product: Product }) {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="prose max-w-none">
          <h2>Description</h2>
          <p>{product.description}</p>
          <h2>Specifications</h2>
          <table>
            <tbody>
              {Object.entries(product.specs).map(([key, value]) => (
                <tr key={key}><th>{key}</th><td>{value}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-md border border-slate-200 p-5">
          <h2 className="text-xl font-black">Reviews</h2>
          <p className="mt-2 text-sm text-slate-600">Authenticated review submission is ready to connect once Clerk and Supabase credentials are configured.</p>
        </div>
      </div>
    </section>
  );
}
