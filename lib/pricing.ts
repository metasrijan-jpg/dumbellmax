import { siteConfig } from "@/lib/site";
import { formatRs, isKathmanduValleyLocation } from "@/lib/utils";

export function calculatePricing(quantity: number, location = "") {
  const safeQuantity = Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 1;
  const isOffer = safeQuantity >= siteConfig.offerThresholdKg;
  const unitPrice = isOffer ? siteConfig.offerPricePerKg : siteConfig.pricePerKg;
  const freeKg = isOffer ? Math.floor(safeQuantity / siteConfig.offerThresholdKg) * siteConfig.offerFreeKgPerThreshold : 0;
  const billableKg = Math.max(safeQuantity - freeKg, 1);
  const subtotal = billableKg * unitPrice;
  const deliveryFee = isKathmanduValleyLocation(location)
    ? siteConfig.deliveryInsideValley
    : siteConfig.deliveryOutsideValley;
  const total = subtotal + deliveryFee;

  return {
    quantity: safeQuantity,
    isOffer,
    unitPrice,
    freeKg,
    billableKg,
    subtotal,
    deliveryFee,
    total,
    subtotalLabel: formatRs(subtotal),
    deliveryLabel: formatRs(deliveryFee),
    totalLabel: formatRs(total),
    unitLabel: formatRs(unitPrice)
  };
}
