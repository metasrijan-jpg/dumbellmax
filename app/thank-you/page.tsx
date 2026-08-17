import Link from "next/link";
import { CheckCircle2, PhoneCall } from "lucide-react";
import { formatRs } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined, fallback: string) {
  if (Array.isArray(value)) return value[0] || fallback;
  return value || fallback;
}

export default async function ThankYouPage({
  searchParams
}: {
  searchParams: Promise<SearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const orderId = firstValue(resolvedSearchParams.orderId, "DMX-0000");
  const productName = firstValue(resolvedSearchParams.productName, siteConfig.productName);
  const quantity = Number(firstValue(resolvedSearchParams.quantity, "1")) || 1;
  const totalPrice = Number(firstValue(resolvedSearchParams.totalPrice, "0")) || 0;

  return (
    <main className="section flex min-h-screen items-center justify-center py-12">
      <div className="container-shell max-w-3xl">
        <div className="card overflow-hidden p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-4 py-2 text-sm font-semibold text-emerald-200">
            <CheckCircle2 size={16} />
            Thank you for your order!
          </div>
          <h1 className="mt-6 font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-5xl">
            Your DumbellMax order is confirmed.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/72">
            Our sales representative will call you soon to confirm your order. We appreciate your trust in Dumbell Max.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Info label="Order ID" value={orderId} />
            <Info label="Product ordered" value={productName} />
            <Info label="Quantity" value={`${quantity} kg`} />
            <Info label="Total price" value={formatRs(totalPrice)} />
            <Info label="Payment method" value="Cash On Delivery" />
            <Info label="Support" value={siteConfig.replyToEmail} />
          </div>

          <div className="mt-8 rounded-3xl border border-white/8 bg-white/5 p-5 text-sm leading-7 text-white/72">
            Our sales representative will call you soon to confirm your order.
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/" className="premium-button-primary">
              Back to Home
            </Link>
            <a href={`tel:${siteConfig.contactPhone}`} className="premium-button-secondary">
              <PhoneCall size={16} />
              Call {siteConfig.contactPhone}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
      <div className="text-xs uppercase tracking-[0.18em] text-white/45">{label}</div>
      <div className="mt-2 text-base font-semibold text-white">{value}</div>
    </div>
  );
}
