import { UserProfile } from "@clerk/nextjs";

export default function AccountPage() {
  const hasClerkKey = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  return (
    <section className="section-pad">
      <div className="container-page">
        <h1 className="mb-6 text-3xl font-black text-slate-950">My Account</h1>
        {hasClerkKey ? (
          <UserProfile />
        ) : (
          <div className="rounded-md border border-slate-200 bg-white p-5 text-sm text-slate-600">
            Add Clerk keys in `.env.local` to enable the account profile.
          </div>
        )}
      </div>
    </section>
  );
}
