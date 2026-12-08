import type { Metadata } from "next";
import Link from "next/link";
import StrawberryGallery from "@/app/components/StrawberryGallery";
import styles from "@/app/components/StrawberryProduct.module.css";
import { PRODUCTS } from "@/app/data/products";

const product = PRODUCTS["strawberry-lemonade"];
const description = "Atlas Strawberry Lemonade is a zero-sugar electrolyte drink mix with 16 single-serve sticks per pouch. Currently out of stock online.";

export const metadata: Metadata = {
  title: "Strawberry Lemonade Electrolytes | Atlas Hydration",
  description,
  alternates: { canonical: "https://atlas-hydration.com/products/strawberry-lemonade" },
  openGraph: {
    title: "Strawberry Lemonade Electrolytes | Atlas Hydration",
    description,
    images: [{ url: product.images[0], alt: "Atlas Strawberry Lemonade electrolyte mix pouch" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strawberry Lemonade Electrolytes | Atlas Hydration",
    description,
    images: [product.images[0]],
  },
};

export default function StrawberryLemonadePage() {
  return (
    <main className="featured-product" aria-labelledby="strawberry-title">
      <div className="container">
        <div className="featured-product__grid">
          <div className="featured-product__image"><StrawberryGallery /></div>
          <div className="featured-product__info">
            <p className="featured-product__eyebrow">Daily Hydration</p>
            <h1 className="featured-product__title" id="strawberry-title">Strawberry Lemonade<br />Electrolyte Mix</h1>
            <p className="featured-product__subtitle">Strawberry meets classic lemonade in a zero-sugar electrolyte mix. 16 sticks per pouch.</p>
            <div className={styles.status}>
              <strong>Out of stock</strong>
              <p>You made Strawberry Lemonade a fan favorite. We’re already working on new flavors, and Grapefruit Zest is here now.</p>
              <Link className={styles.flavorLink} href="/products/grapefruit">Try Grapefruit Zest</Link>
            </div>
            <p className={styles.support}>Questions about an existing order or subscription? <a href="mailto:support@atlas-hydration.com">Contact Atlas Support</a>.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
