"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, ShieldCheck, Truck, PhoneCall } from "lucide-react";
import { calculatePricing } from "@/lib/pricing";
import { siteConfig } from "@/lib/site";
import { formatRs } from "@/lib/utils";

type CheckoutFormProps = {
  initialProductName: string;
  initialQuantity: number;
  initialLocation?: string;
  initialNotes?: string;
};

export default function CheckoutForm({
  initialProductName,
  initialQuantity,
  initialLocation = "",
  initialNotes = ""
}: CheckoutFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successNote, setSuccessNote] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    location: initialLocation,
    productName: initialProductName,
    quantity: initialQuantity,
    notes: initialNotes
  });

  const pricing = useMemo(() => calculatePricing(form.quantity, form.location), [form.quantity, form.location]);

  useEffect(() => {
    setForm((current) => ({ ...current, productName: initialProductName, quantity: initialQuantity }));
  }, [initialProductName, initialQuantity]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");
    setSuccessNote("");

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          quantity: Number(form.quantity)
        })
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; order?: { orderId: string; productName: string; quantity: number; totalPrice: number } ; message?: string }
        | null;

      if (!response.ok || !payload?.success || !payload.order) {
        throw new Error(payload?.message || "Order submission failed. Please try again.");
      }

      router.push(
        `/thank-you?orderId=${encodeURIComponent(payload.order.orderId)}&productName=${encodeURIComponent(
          payload.order.productName
        )}&quantity=${encodeURIComponent(String(payload.order.quantity))}&totalPrice=${encodeURIComponent(
          String(payload.order.totalPrice)
        )}`
      );
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong.");
      setSuccessNote("Your order was not submitted. Please check the details and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card p-5 sm:p-7">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full Name">
          <input
            className="input"
            value={form.fullName}
            onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
            placeholder="Your full name"
            required
          />
        </Field>
        <Field label="Phone Number">
          <input
            className="input"
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
            placeholder="98xxxxxxxx"
            required
          />
        </Field>
        <Field label="Email Address">
          <input
            className="input"
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            placeholder="you@example.com"
            required
          />
        </Field>
        <Field label="Exact Location">
          <input
            className="input"
            value={form.location}
            onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))}
            placeholder="Kindly share your exact location"
            required
          />
        </Field>
        <Field label="Product Name">
          <input className="input opacity-90" value={form.productName} readOnly />
        </Field>
        <Field label="Quantity">
          <input
            className="input"
            type="number"
            min={1}
            value={form.quantity}
            onChange={(event) => setForm((current) => ({ ...current, quantity: Math.max(1, Number(event.target.value) || 1) }))}
            required
          />
        </Field>
        <Field label="Price Per Piece">
          <input className="input opacity-90" value={formatRs(pricing.unitPrice)} readOnly />
        </Field>
        <Field label="Total Price">
          <input className="input opacity-90" value={formatRs(pricing.total)} readOnly />
        </Field>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Stat label="Subtotal" value={formatRs(pricing.subtotal)} />
        <Stat label="Delivery Fee" value={formatRs(pricing.deliveryFee)} />
        <Stat label="Payable" value={formatRs(pricing.total)} />
      </div>

      <div className="mt-6 rounded-3xl border border-white/8 bg-white/5 p-4 text-sm leading-7 text-white/70">
        <div className="font-semibold text-white">Order summary</div>
        <div className="mt-1">
          {pricing.quantity} kg of {siteConfig.productName} at {formatRs(pricing.unitPrice)} per kg.
          {pricing.isOffer ? ` You’re unlocking the offer price and ${pricing.freeKg}kg free.` : " Add 10kg or more to unlock the offer."}
        </div>
      </div>

      <Field label="Notes">
        <textarea
          className="input min-h-28"
          value={form.notes}
          onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
          placeholder="Optional note for the sales team"
        />
      </Field>

      {error ? (
        <div className="mt-4 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">{error}</div>
      ) : null}
      {successNote ? (
        <div className="mt-4 rounded-2xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">{successNote}</div>
      ) : null}

      <button type="submit" disabled={submitting} className="premium-button-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70">
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Submitting Order...
          </>
        ) : (
          <>
            Order Now
            <ArrowRight size={16} />
          </>
        )}
      </button>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-black/20 px-4 py-3 text-sm text-white/75">
          <ShieldCheck size={16} className="text-amber-300" />
          Cash on Delivery
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-black/20 px-4 py-3 text-sm text-white/75">
          <Truck size={16} className="text-rose-300" />
          Fast delivery
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-black/20 px-4 py-3 text-sm text-white/75">
          <PhoneCall size={16} className="text-emerald-300" />
          {siteConfig.contactPhone}
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label>
      <span className="label">{label}</span>
      {children}
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
      <div className="text-xs uppercase tracking-[0.18em] text-white/45">{label}</div>
      <div className="mt-2 text-lg font-bold text-white">{value}</div>
    </div>
  );
}
