import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import { formatKES } from "@/lib/utils";

export default function AdminProductsPage() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <h1 className="text-3xl font-black text-slate-950">Products</h1>
        <Button><Link href="/admin/products/new">New Product</Link></Button>
      </div>
      <div className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr><th className="p-3">Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="flex items-center gap-3 p-3"><Image src={product.images[0]} alt={product.name} width={48} height={48} className="rounded border object-contain p-1" /> <strong>{product.name}</strong></td>
                <td>{product.category}</td>
                <td>{formatKES(product.price)}</td>
                <td>{product.stock}</td>
                <td><span className="rounded-full bg-green-50 px-2 py-1 text-xs font-bold text-green-700">Active</span></td>
                <td><Link className="font-bold text-brand" href={`/admin/products/${product.id}`}>Edit</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
