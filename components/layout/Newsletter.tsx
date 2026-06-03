"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [message, setMessage] = useState("");

  async function subscribe(formData: FormData) {
    setMessage("");
    const email = String(formData.get("email") || "");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const payload = await response.json();
    setMessage(payload.message);
  }

  return (
    <section className="border-y border-slate-200 bg-slate-50 py-10">
      <div className="container-page flex flex-col items-center gap-4 text-center">
        <h2 className="text-2xl font-black text-slate-950">Subscribe to our newsletter</h2>
        <form action={subscribe} className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <Input type="email" name="email" required placeholder="Enter your email" />
          <Button><Send className="h-4 w-4" /> Subscribe</Button>
        </form>
        {message ? <p className="text-sm text-slate-600">{message}</p> : null}
      </div>
    </section>
  );
}
