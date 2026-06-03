import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ProductForm() {
  return (
    <form className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 md:grid-cols-2">
      {["Name", "Slug", "Price", "Compare Price", "SKU", "Stock", "Brand"].map((field) => (
        <label key={field}>
          <span className="mb-1 block text-sm font-semibold">{field}</span>
          <Input />
        </label>
      ))}
      <label>
        <span className="mb-1 block text-sm font-semibold">Category</span>
        <select className="h-11 w-full rounded-md border-slate-200">
          <option>Laptops</option>
          <option>Smartphones</option>
          <option>Cameras</option>
          <option>Accessories</option>
        </select>
      </label>
      <label className="md:col-span-2">
        <span className="mb-1 block text-sm font-semibold">Description</span>
        <textarea className="min-h-32 w-full rounded-md border-slate-200" />
      </label>
      <div className="md:col-span-2 flex flex-wrap gap-4">
        <label className="flex items-center gap-2"><input type="checkbox" /> Featured</label>
        <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Active</label>
      </div>
      <div className="md:col-span-2">
        <Button type="button">Save Product</Button>
      </div>
    </form>
  );
}
