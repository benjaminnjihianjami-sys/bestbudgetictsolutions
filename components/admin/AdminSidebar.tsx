import Link from "next/link";
import { BarChart3, Boxes, Megaphone, ShoppingBag, Users } from "lucide-react";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/products", label: "Products", icon: Boxes },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/offers", label: "Offers", icon: Megaphone },
  { href: "/admin/users", label: "Users", icon: Users },
];

export function AdminSidebar() {
  return (
    <aside className="min-h-screen border-r border-slate-200 bg-white p-4">
      <Link href="/" className="mb-8 block text-xl font-black text-brand">B.B.ICT.S Admin</Link>
      <nav className="space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className="flex h-11 items-center gap-3 rounded-md px-3 text-sm font-bold text-slate-700 hover:bg-brand hover:text-white">
              <Icon className="h-4 w-4" /> {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
