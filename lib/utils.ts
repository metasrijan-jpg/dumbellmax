import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRs(value: number) {
  return `Rs ${new Intl.NumberFormat("en-NP", { maximumFractionDigits: 0 }).format(value)}`;
}

export function formatDateTime(date = new Date()) {
  return new Intl.DateTimeFormat("en-NP", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

export function formatOrderId(date = new Date()) {
  const stamp = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("");
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()].map((value) => String(value).padStart(2, "0")).join("");
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DMX-${stamp}-${time}-${suffix}`;
}

export function isKathmanduValleyLocation(location: string) {
  const normalized = location.toLowerCase();
  const keywords = [
    "kathmandu",
    "kathmandu valley",
    "lalitpur",
    "bhaktapur",
    "kirtipur",
    "tokha",
    "chandragiri",
    "nagarjun",
    "budhanilkantha",
    "gokarneshwor",
    "shankharapur",
    "dakshinkali",
    "godawari",
    "mahalaxmi",
    "suryabinayak",
    "madhyapur thimi",
    "thimi"
  ];

  return keywords.some((keyword) => normalized.includes(keyword));
}

export function normalizePhone(phone: string) {
  return phone.replace(/\s+/g, "").trim();
}
