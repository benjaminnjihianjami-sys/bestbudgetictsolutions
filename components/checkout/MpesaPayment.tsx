"use client";

import { useState } from "react";
import { Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function MpesaPayment({ amount }: { amount: number }) {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  async function pay() {
    const response = await fetch("/api/mpesa/stk-push", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, amount, orderId: `demo-${Date.now()}` }),
    });
    const payload = await response.json();
    setMessage(payload.message);
  }

  return (
    <div className="space-y-3">
      <Input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="07XXXXXXXX" />
      <Button type="button" onClick={pay}><Smartphone className="h-4 w-4" /> Pay with M-Pesa</Button>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </div>
  );
}
