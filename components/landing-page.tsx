"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Minus, Plus, ShieldCheck, Star, Truck, Phone, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { benefits, faqs, productImages, siteConfig, testimonials, trustPoints } from "@/lib/site";
import { calculatePricing } from "@/lib/pricing";
import { formatRs } from "@/lib/utils";
import { cn } from "@/lib/utils";

function buildCheckoutUrl(quantity: number, location = "") {
  const pricing = calculatePricing(quantity, location);
  const params = new URLSearchParams({
    productName: siteConfig.productName,
    quantity: String(pricing.quantity),
    pricePerPiece: String(pricing.unitPrice),
    subtotal: String(pricing.subtotal),
    deliveryFee: String(pricing.deliveryFee),
    totalPrice: String(pricing.total)
  });

  return `/checkout?${params.toString()}`;
}

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="pill mx-auto mb-4 w-fit">{eyebrow}</div>
      <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-white/72 sm:text-lg">{description}</p>
    </div>
  );
}

function CTAButtons({ href }: { href: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href={href} className="premium-button-primary">
        Purchase Now <ArrowRight size={16} />
      </Link>
      <Link href={href} className="premium-button-secondary">
        Order Now
      </Link>
      <Link href={href} className="premium-button-secondary">
        Buy Now
      </Link>
    </div>
  );
}

export default function LandingPage() {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const pricing = useMemo(() => calculatePricing(quantity), [quantity]);
  const checkoutHref = useMemo(() => buildCheckoutUrl(quantity), [quantity]);

  const currentImage = productImages[activeImage] || productImages[0];

  return (
    <main>
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#130c09]/80 backdrop-blur-xl">
        <div className="container-shell flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.svg" alt="DumbellMax logo" width={200} height={54} className="h-12 w-auto" priority />
            <div>
              <div className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight">{siteConfig.brandName}</div>
              <div className="text-xs uppercase tracking-[0.18em] text-white/55">{siteConfig.deliveryPromise}</div>
            </div>
          </Link>
          <a className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 md:inline-flex" href={`tel:${siteConfig.contactPhone}`}>
            <Phone size={14} /> {siteConfig.contactPhone}
          </a>
        </div>
      </header>

      <section className="section pt-10 lg:pt-16">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative">
            <div className="pill mb-5 w-fit">Cash on Delivery • Fast delivery • Premium strength gear</div>
            <h1 className="max-w-3xl font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {siteConfig.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              DumbellMax is a practical and easy-to-use dumbbell for home workouts, strength routines, and everyday exercise. Train at your own pace with a simple tool that fits your life.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/60">{siteConfig.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CTAButtons href={checkoutHref} />
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="glass rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-amber-400" size={20} />
                  <div>
                    <div className="font-semibold text-white">Cash on Delivery</div>
                    <div className="text-sm text-white/60">Pay only when your order arrives.</div>
                  </div>
                </div>
              </div>
              <div className="glass rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <Truck className="text-rose-300" size={20} />
                  <div>
                    <div className="font-semibold text-white">24hr delivery in Kathmandu Valley</div>
                    <div className="text-sm text-white/60">Outside valley delivery fee: Rs 100.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-8 h-36 w-36 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="absolute bottom-10 right-6 h-36 w-36 rounded-full bg-rose-500/20 blur-3xl" />
            <div className="card overflow-hidden">
              <div className="relative aspect-[4/5]">
                <Image
                  src={currentImage}
                  alt="DumbellMax hero product image"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0907]/85 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur">
                    <Sparkles size={14} className="text-amber-300" />
                    Premium training gear
                  </div>
                  <div className="mt-4 max-w-xl rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur-md">
                    <div className="text-sm text-white/70">Starting at</div>
                    <div className="mt-1 text-3xl font-black text-white">{formatRs(siteConfig.pricePerKg)}/kg</div>
                    <div className="mt-2 text-sm text-white/65">Offer price: {formatRs(siteConfig.offerPricePerKg)}/kg when you buy 10kg or more.</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {productImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    "relative h-20 w-24 flex-none overflow-hidden rounded-2xl border transition",
                    activeImage === index ? "border-amber-400/80 shadow-glow" : "border-white/10 opacity-70"
                  )}
                  aria-label={`Show product image ${index + 1}`}
                >
                  <Image src={image} alt={`DumbellMax ${index + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="card overflow-hidden p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/45">Product showcase</div>
                <h3 className="mt-2 text-2xl font-bold text-white">Sliding product images</h3>
              </div>
              <div className="pill">Tap an image to preview</div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {productImages.map((image, index) => (
                <div key={image} className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/8 bg-white/5">
                  <Image src={image} alt={`DumbellMax gallery ${index + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6 sm:p-8">
            <div className="pill mb-4 w-fit">{siteConfig.productName}</div>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white">Simple, compact, and built for consistency.</h2>
            <p className="mt-4 text-base leading-7 text-white/70">{siteConfig.description}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                <div className="text-sm text-white/55">Price per kg</div>
                <div className="mt-1 text-2xl font-black text-white">{pricing.unitLabel}</div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                <div className="text-sm text-white/55">Current total</div>
                <div className="mt-1 text-2xl font-black text-white">{pricing.subtotalLabel}</div>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-amber-400/25 bg-amber-400/10 p-4">
              <div className="text-sm font-semibold text-amber-200">Offer</div>
              <div className="mt-1 text-white/85">{getOfferText(pricing.quantity)}</div>
            </div>

            <div className="mt-6 rounded-3xl border border-white/8 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white/65">Quantity in kg</div>
                  <div className="text-xs text-white/45">Change quantity to update the price live.</div>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/8 bg-white/5 text-white transition hover:bg-white/10"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                    className="w-20 bg-transparent text-center text-lg font-bold outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/8 bg-white/5 text-white transition hover:bg-white/10"
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-black/20 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/45">Billable kg</div>
                  <div className="mt-2 text-xl font-bold text-white">{pricing.billableKg} kg</div>
                </div>
                <div className="rounded-2xl bg-black/20 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/45">Delivery fee</div>
                  <div className="mt-2 text-xl font-bold text-white">Calculated at checkout</div>
                </div>
                <div className="rounded-2xl bg-black/20 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/45">Estimated subtotal</div>
                  <div className="mt-2 text-xl font-bold text-white">{pricing.subtotalLabel}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CTAButtons href={checkoutHref} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why buy DumbellMax"
            title="Small tool. Big training potential."
            description="A dumbbell is one of the simplest ways to train consistently, and DumbellMax makes the process practical, affordable, and easy to start."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="card p-6">
                <CheckCircle2 className="text-amber-300" size={22} />
                <h3 className="mt-4 text-xl font-bold text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/68">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <CTAButtons href={checkoutHref} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by customers who want simple home workouts."
            description="Real feedback helps build confidence. DumbellMax is designed for people who want a no-fuss, dependable strength training option."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={`${testimonial.name}-${testimonial.city}`} className="card p-6">
                <div className="flex items-center gap-1 text-amber-300">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-4 text-base leading-7 text-white/80">“{testimonial.quote}”</p>
                <div className="mt-5 border-t border-white/8 pt-4">
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-white/50">{testimonial.city}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Clear answers before you order."
            description="A transparent checkout experience helps customers feel confident and reduces hesitation."
          />

          <div className="mx-auto mt-10 max-w-4xl space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="card group overflow-hidden">
                <summary className="cursor-pointer list-none px-6 py-5 text-left text-lg font-semibold text-white marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/60 group-open:bg-amber-400 group-open:text-brown-950">
                      Open
                    </span>
                  </span>
                </summary>
                <div className="px-6 pb-6 text-sm leading-7 text-white/70">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section pb-24">
        <div className="container-shell">
          <div className="card relative overflow-hidden px-6 py-10 sm:px-10">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 via-transparent to-rose-500/10" />
            <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <div className="pill mb-5 w-fit">Ready to start your routine?</div>
                <h2 className="max-w-2xl font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Build strength today with a simple COD order.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
                  Place your order now and our team will confirm the details quickly. You can pay on delivery, and we’ll keep the process fast and easy.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <CTAButtons href={checkoutHref} />
                </div>
              </div>

              <div className="grid gap-3">
                {trustPoints.map((point) => (
                  <div key={point} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-black/20 px-4 py-3 text-sm text-white/80">
                    <CheckCircle2 className="text-amber-300" size={18} />
                    {point}
                  </div>
                ))}
                <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/72">
                  Need help? Call {siteConfig.contactPhone}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function getOfferText(quantity: number) {
  if (quantity >= siteConfig.offerThresholdKg) {
    const freeKg = Math.floor(quantity / siteConfig.offerThresholdKg) * siteConfig.offerFreeKgPerThreshold;
    return `You selected ${quantity}kg, so ${freeKg}kg comes free. Offer price: ${formatRs(siteConfig.offerPricePerKg)}/kg.`;
  }

  return `Select 10kg or more to unlock ${formatRs(siteConfig.offerPricePerKg)}/kg and 1kg free for every 10kg purchased.`;
}
