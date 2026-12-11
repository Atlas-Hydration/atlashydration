import type { Metadata } from "next";
import GrapefruitComparison from "@/app/components/home/GrapefruitComparison";
import FeaturedProduct from "@/app/components/home/FeaturedProduct";
import { PurchaseSelectionProvider } from "@/app/context/PurchaseSelectionContext";
export const metadata: Metadata = {
 title: "Grapefruit Electrolytes | Atlas Hydration",
 alternates: { canonical: "https://atlas-hydration.com/products/grapefruit" },
};
export default function GrapefruitPage() { return <PurchaseSelectionProvider><FeaturedProduct /><GrapefruitComparison /></PurchaseSelectionProvider>; }
