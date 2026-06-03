 "use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { products } from "@/lib/data";
import { formatKES } from "@/lib/utils";

const chart = Array.from({ length: 12 }).map((_, index) => ({ day: `${index + 1}`, revenue: 48000 + index * 8500 }));

export default function AdminDashboardPage() {
  const stats = [
    ["Total Revenue", formatKES(1265000)],
    ["Orders Today", "18"],
    ["Pending Orders", "7"],
    ["Total Products", String(products.length)],
    ["Low Stock", String(products.filter((product) => product.stock < 8).length)],
  ];

  return (
    <div>
      <h1 className="text-3xl font-black text-slate-950">Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-5">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-md border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-md border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-xl font-black">Revenue, Last 30 Days</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chart}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#043ea8" fill="#043ea8" fillOpacity={0.18} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
