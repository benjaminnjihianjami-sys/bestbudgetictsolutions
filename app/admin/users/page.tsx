export default function AdminUsersPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-slate-950">Users</h1>
      <div className="mt-6 rounded-md border border-slate-200 bg-white p-5 text-sm text-slate-600">
        User records sync from Clerk webhooks to Supabase. Admin promotion uses Clerk publicMetadata.role.
      </div>
    </div>
  );
}
