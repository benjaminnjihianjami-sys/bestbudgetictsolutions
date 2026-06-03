import Link from "next/link";
import { CreditCard, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="container-page grid gap-8 py-12 md:grid-cols-4">
        <div>
          <h3 className="mb-4 text-lg font-black">About B.B.ICT.S</h3>
          <p className="text-sm leading-6 text-slate-300">Best Budget ICT Solutions supplies dependable technology for homes, schools, creators, and Kenyan businesses.</p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p className="flex gap-2"><MapPin className="h-4 w-4 text-brand-accent" /> Nairobi, Kenya</p>
            <p className="flex gap-2"><Phone className="h-4 w-4 text-brand-accent" /> +254 700 000 000</p>
            <p className="flex gap-2"><Mail className="h-4 w-4 text-brand-accent" /> sales@bbicts.co.ke</p>
          </div>
        </div>
        {[
          ["Categories", ["Laptops", "Smartphones", "Cameras", "Accessories"]],
          ["Information", ["About Us", "Contact", "Privacy Policy", "Orders"]],
          ["Service", ["My Account", "View Cart", "Wishlist", "Track Order"]],
        ].map(([title, items]) => (
          <div key={title as string}>
            <h3 className="mb-4 text-lg font-black">{title}</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {(items as string[]).map((item) => (
                <li key={item}><Link className="hover:text-white" href={item === "View Cart" ? "/cart" : "/store"}>{item}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-page flex flex-col items-center justify-between gap-3 text-sm text-slate-400 md:flex-row">
          <p>Copyright 2026 Best Budget ICT Solutions. All rights reserved.</p>
          <div className="flex items-center gap-3"><CreditCard className="h-5 w-5" /> Visa · Mastercard · M-Pesa · PayPal</div>
        </div>
      </div>
    </footer>
  );
}
