import { formatKES } from "@/lib/utils";

const orders = [
  { id: "ORD-1001", customer: "Mary Wanjiku", method: "MPESA", status: "PROCESSING", total: 98500 },
  { id: "ORD-1002", customer: "Brian Otieno", method: "CARD", status: "PENDING", total: 36500 },
  { id: "ORD-1003", customer: "Amina Hassan", method: "COD", status: "SHIPPED", total: 12500 },
];

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-slate-950">Orders</h1>
      <div className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-3">Order</th><th>Customer</th><th>Payment</th><th>Status</th><th>Total</th></tr></thead>
          <tbody>{orders.map((order) => <tr key={order.id} className="border-t"><td className="p-3 font-bold">{order.id}</td><td>{order.customer}</td><td>{order.method}</td><td>{order.status}</td><td>{formatKES(order.total)}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
