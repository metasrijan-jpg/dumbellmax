import { formatRs } from "@/lib/utils";

export const siteConfig = {
  brandName: process.env.BRAND_NAME || "Dumbell Max",
  productName: "DumbellMax",
  headline: "One Dumbbell. Countless Workouts. A Stronger You.",
  description:
    "DumbellMax is a practical, premium-feel dumbbell for home workouts, strength training, and everyday exercise. Simple, compact, and built for consistency.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
  supportEmail: process.env.BUSINESS_EMAIL || "metasrijan@gmail.com",
  replyToEmail: process.env.EMAIL_FROM || "metasrijan@gmail.com",
  contactPhone: "9851401711",
  deliveryPromise: "Delivery within 24 hours in Kathmandu Valley",
  pricePerKg: 250,
  offerPricePerKg: 225,
  offerThresholdKg: 10,
  offerFreeKgPerThreshold: 1,
  deliveryInsideValley: 0,
  deliveryOutsideValley: 100,
  currencyLabel: "NPR"
} as const;

export const productImages = [
  "/products/dumbellmax-hero.png",
  "/products/dumbellmax-1.png",
  "/products/dumbellmax-2.png",
  "/products/dumbellmax-3.png"
];

export const benefits = [
  {
    title: "Builds Strength",
    description: "Helps strengthen and tone your arms, shoulders, chest, back, and legs."
  },
  {
    title: "Supports Muscle Growth",
    description: "Resistance training can help develop stronger, more defined muscles."
  },
  {
    title: "Workout Anywhere",
    description: "Perfect for home, gym, office, or outdoor workouts."
  },
  {
    title: "Saves Time",
    description: "Get an effective workout without complicated equipment or setup."
  },
  {
    title: "Improves Mobility",
    description: "Regular resistance exercises can support overall fitness and movement."
  },
  {
    title: "Versatile Training",
    description: "Use it for curls, presses, squats, lunges, rows, and more."
  }
];

export const testimonials = [
  {
    quote: "Better than I expected. Great for my home workout!",
    name: "Anup S.",
    city: "Kathmandu"
  },
  {
    quote: "Simple, easy to use and perfect for my daily exercise.",
    name: "Ramesh K.",
    city: "Lalitpur"
  },
  {
    quote: "I really like DumbellMax. Good quality and very convenient for home workouts.",
    name: "Suman T.",
    city: "Bhaktapur"
  },
  {
    quote: "Very useful for beginners like me. I can exercise at home without going to the gym every day.",
    name: "Prakash B.",
    city: "Kathmandu"
  },
  {
    quote: "Good product for the price. I’m happy with my purchase.",
    name: "Nisha R.",
    city: "Pokhara"
  },
  {
    quote: "DumbellMax has made my home workouts much easier. Highly recommended!",
    name: "Bikash M.",
    city: "Chitwan"
  }
];

export const faqs = [
  {
    question: "Is DumbellMax suitable for beginners?",
    answer:
      "Yes. DumbellMax is suitable for beginners as well as experienced users. Start with a comfortable weight and increase gradually."
  },
  {
    question: "What exercises can I do with DumbellMax?",
    answer:
      "You can use DumbellMax for bicep curls, shoulder presses, chest exercises, squats, lunges, rows, and many more strength routines."
  },
  {
    question: "Can I use DumbellMax at home?",
    answer:
      "Absolutely. DumbellMax is designed to make home workouts simple and convenient without requiring a full gym setup."
  },
  {
    question: "Can DumbellMax help me build muscle?",
    answer:
      "Regular resistance training with dumbbells can help strengthen and develop muscles when combined with consistency, nutrition, and proper form."
  },
  {
    question: "How often should I use DumbellMax?",
    answer:
      "You can use it 3 to 5 times per week depending on your routine. Consistency matters more than long sessions."
  },
  {
    question: "How do I choose the right weight?",
    answer:
      "Choose a weight that feels manageable for your current fitness level. You should be able to complete your set with good form while still feeling challenged."
  }
];

export const trustPoints = [
  "Cash on Delivery available",
  "Fast delivery",
  "Customer support",
  "Easy order process",
  "24hr delivery inside Kathmandu Valley"
];

export const sheetHeaders = [
  "Order ID",
  "Date & Time",
  "Customer Name",
  "Phone Number",
  "Email Address",
  "Exact Location",
  "Product Name",
  "Quantity",
  "Price Per Piece",
  "Subtotal",
  "Delivery Fee",
  "Total Price",
  "Payment Method",
  "Order Status",
  "Notes"
];

export const statusOptions = ["New Order", "Order Confirmed", "Order Ongoing", "Delivered", "Cancelled"] as const;

export function getOfferCopy(quantity: number) {
  if (quantity >= siteConfig.offerThresholdKg) {
    const freeKg = Math.floor(quantity / siteConfig.offerThresholdKg) * siteConfig.offerFreeKgPerThreshold;
    return `Buy ${siteConfig.offerThresholdKg}kg, get ${siteConfig.offerFreeKgPerThreshold}kg free. You get ${freeKg}kg free on this order.`;
  }

  return `Standard price: ${formatRs(siteConfig.pricePerKg)} per kg.`;
}
