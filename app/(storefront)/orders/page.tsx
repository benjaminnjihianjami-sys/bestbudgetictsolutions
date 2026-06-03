export default function OrdersPage() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <h1 className="text-3xl font-black text-slate-950">Order History</h1>
        <p className="mt-3 text-slate-600">Orders will appear here after Clerk authentication and Supabase order persistence are configured.</p>
      </div>
    </section>
  );
}
