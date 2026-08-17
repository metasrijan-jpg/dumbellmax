import Link from "next/link";
import CheckoutForm from "@/components/checkout-form";
import { siteConfig } from "@/lib/site";

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined, fallback: string) {
  if (Array.isArray(value)) return value[0] || fallback;
  return value || fallback;
}

function firstNumber(value: string | string[] | undefined, fallback: number) {
  const raw = firstValue(value, String(fallback));
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

export async function generateMetadata() {
  return {
    title: `Checkout | ${siteConfig.brandName}`
  };
}

export default async function CheckoutPage({
  searchParams
}: {
  searchParams: Promise<SearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const productName = firstValue(resolvedSearchParams.productName, siteConfig.productName);
  const quantity = firstNumber(resolvedSearchParams.quantity, 1);
  const location = firstValue(resolvedSearchParams.location, "");

  return (
    <main className="section py-10 lg:py-14">
      <div className="container-shell">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <div className="pill w-fit">Checkout</div>
            <h1 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
              Complete your COD order
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65">
              Review your order details and submit your delivery information. We&apos;ll save the order, send confirmation emails, and redirect you to the thank you page.
            </p>
          </div>
          <Link href="/" className="premium-button-secondary hidden md:inline-flex">
            Back to Home
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.65fr]">
          <CheckoutForm initialProductName={productName} initialQuantity={quantity} initialLocation={location} />

          <aside className="space-y-4">
            <div className="card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/45">Order flow</div>
              <div className="mt-4 space-y-4 text-sm leading-7 text-white/72">
                <div>1. Fill in your contact details and exact location.</div>
                <div>2. Submit the order using Cash On Delivery.</div>
                <div>3. We save the order to Google Sheets.</div>
                <div>4. You receive an order confirmation email.</div>
                <div>5. We call you to confirm the order.</div>
              </div>
            </div>

            <div className="card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/45">Support</div>
              <div className="mt-3 text-2xl font-bold text-white">{siteConfig.contactPhone}</div>
              <div className="mt-2 text-sm leading-7 text-white/65">
                Need help before you order? Contact us for quick support and delivery guidance.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
