import type { Metadata } from "next";
import HeroSection from "@/app/components/home/HeroSection";
import ProofStrip from "@/app/components/home/ProofStrip";
import GrapefruitComparison from "@/app/components/home/GrapefruitComparison";
import FeaturedProduct from "@/app/components/home/FeaturedProduct";
import BottleSection from "@/app/components/home/BottleSection";
import ScienceSection from "@/app/components/home/ScienceSection";
import ReviewsSection from "@/app/components/home/ReviewsSection";
import WhyAtlasSection from "@/app/components/home/WhyAtlasSection";
import HydrationBenefits from "@/app/components/home/HydrationBenefits";
import BlogSection from "@/app/components/home/BlogSection";
import FounderSection from "@/app/components/home/FounderSection";
import FaqSection from "@/app/components/home/FaqSection";
import DarkCta from "@/app/components/home/DarkCta";
import StickyBuyBar from "@/app/components/home/StickyBuyBar";
import { twitterCard } from "@/app/data/seo";
import { PurchaseSelectionProvider } from "@/app/context/PurchaseSelectionContext";


export const metadata: Metadata = {
  title: "Atlas Hydration | Zero-Sugar Electrolyte Mixes",
  description:
    "Explore Atlas Grapefruit, a clean, refreshing twist on daily hydration.",
  keywords:
    "electrolyte drink mix, zero sugar electrolytes, sports hydration, Atlas Hydration, electrolyte powder, sugar free hydration, recovery drink",
  alternates: { canonical: "https://atlas-hydration.com/" },
  twitter: twitterCard({ title: "Atlas Hydration | Zero-Sugar Electrolyte Mixes", description: "Premium zero-sugar electrolyte drink mixes with B vitamins and amino acids.", image: "https://atlas-hydration.com/og/default.png" }),
  openGraph: {
    type: "website",
    url: "https://atlas-hydration.com/",
    title: "Atlas Hydration | Zero-Sugar Electrolyte Mixes",
    description:
      "Explore Atlas Grapefruit, a clean, refreshing twist on daily hydration.",
    siteName: "Atlas Hydration",
    images: ["https://atlas-hydration.com/images/products/grapefruit/grapefruit-production-pouch.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Atlas Hydration",
  url: "https://atlas-hydration.com",
  logo: "https://atlas-hydration.com/logo.svg",
  description: "Daily performance hydration.",
  sameAs: [
    "https://www.instagram.com/atlashydration",
    "https://www.tiktok.com/@atlashydration",
  ],
  brand: { "@type": "Brand", name: "Atlas Hydration" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Atlas Hydration",
  url: "https://atlas-hydration.com",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <PurchaseSelectionProvider>
      <HeroSection />
      <ProofStrip />
      <FeaturedProduct />
      <ReviewsSection />
      <GrapefruitComparison />
      <BottleSection />
      <ScienceSection />
      <WhyAtlasSection />
      <FounderSection />
      <HydrationBenefits />
      <BlogSection />
      <FaqSection />
      <DarkCta />
      <StickyBuyBar />
      </PurchaseSelectionProvider>
    </>
  );
}
