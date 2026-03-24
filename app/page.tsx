import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner/CTABanner";
import { Hero } from "@/components/Hero/Hero";
import { ServicesPreview } from "@/components/ServicesPreview/ServicesPreview";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { siteName, siteTagline } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home",
  description: siteTagline,
  openGraph: {
    title: `${siteName} — Home`,
    description: siteTagline,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <Testimonials />
      <CTABanner />
    </>
  );
}
