import type { Metadata } from "next";
import { PricingSection } from "@/components/Pricing";

export const metadata: Metadata = {
  title: "Pricing: Free Directory, Family Plan £9.99/month",
  description: "The Skills Directory is free. The Family Plan for daily learning, Atri and the Sunday summary costs £9.99 a month per family and is coming soon.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return <PricingSection />;
}
