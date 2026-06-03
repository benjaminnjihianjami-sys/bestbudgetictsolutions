import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[260px_1fr]">
      <AdminSidebar />
      <main className="p-5 lg:p-8">{children}</main>
    </div>
  );
}
