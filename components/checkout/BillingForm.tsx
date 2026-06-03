import { Input } from "@/components/ui/input";

const fields = ["First name", "Last name", "Email", "Phone", "Address", "City", "Postal code"];

export function BillingForm() {
  return (
    <div className="rounded-md border border-slate-200 p-5">
      <h2 className="text-xl font-black">Billing & Shipping</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <label key={field} className={field === "Address" ? "md:col-span-2" : ""}>
            <span className="mb-1 block text-sm font-semibold">{field}</span>
            <Input required type={field === "Email" ? "email" : "text"} />
          </label>
        ))}
        <label>
          <span className="mb-1 block text-sm font-semibold">County</span>
          <select className="h-11 w-full rounded-md border-slate-200">
            {["Nairobi", "Kiambu", "Mombasa", "Nakuru", "Kisumu", "Uasin Gishu"].map((county) => <option key={county}>{county}</option>)}
          </select>
        </label>
      </div>
    </div>
  );
}
