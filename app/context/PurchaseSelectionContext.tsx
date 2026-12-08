"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { useCart, BOTTLE_DISCOUNT_LIVE, computeCartPricing } from "@/app/context/CartContext";
import { oneTimePouchTotal } from "@/app/data/pricing";
import { PRODUCTS } from "@/app/data/products";
import { STARTER_OFFER_LIVE } from "@/app/data/starterOffer";
import { BLACK_FRIDAY, isBlackFridayProduct } from "@/app/data/blackFriday";
import { openBlackFridayCheckout } from "@/app/lib/blackFridayCheckout";
import type { PurchaseType } from "@/app/components/PurchaseOptions";

export type PurchaseFlavor = "strawberry-lemonade" | "grapefruit";

/**
 * The homepage offer the shopper has picked (flavor, how to buy, quantity,
 * subscription frequency, bottle add-on) and the ONE routine that adds it to the
 * cart. The main buy box, the sticky bar and the bottom Order button all read
 * from here, so they can never add something different from what is selected.
 */
interface PurchaseSelection {
  flavor: PurchaseFlavor;
  setFlavor: (flavor: PurchaseFlavor) => void;
  purchaseType: PurchaseType;
  setPurchaseType: (type: PurchaseType) => void;
  frequency: number;
  setFrequency: (weeks: number) => void;
  qty: number;
  setQty: (qty: number) => void;
  customQtyOpen: boolean;
  setCustomQtyOpen: (open: boolean) => void;
  addBottle: boolean;
  setAddBottle: (add: boolean) => void;

  isPreorder: boolean;
  isSubscribing: boolean;
  /** True when the optional bottle add-on is checked AND currently offered. */
  bottleIncluded: boolean;
  /** Expected cart total for the selection, priced like the cart and Shopify. */
  total: number;
  /** Short description of the selection, e.g. "2 pouches + bottle". */
  offerLabel: string;
  addSelectionToCart: () => Promise<void>;
}

const PurchaseSelectionContext = createContext<PurchaseSelection | null>(null);

export function PurchaseSelectionProvider({ children }: { children: ReactNode }) {
  const { addToCart } = useCart();
  const [flavor, updateFlavor] = useState<PurchaseFlavor>("grapefruit");
  const [purchaseType, setPurchaseType] = useState<PurchaseType>("onetime");
  const [frequency, setFrequency] = useState(2);
  const [qty, setQty] = useState(1);
  const [customQtyOpen, setCustomQtyOpen] = useState(false);
  const [addBottle, setAddBottle] = useState(false);

  const setFlavor = useCallback((next: PurchaseFlavor) => {
    updateFlavor(next);
    setPurchaseType(isBlackFridayProduct(next) || next === "grapefruit" ? "onetime" : "subscribe");
    setQty(1);
    setCustomQtyOpen(false);
    setAddBottle(false);
  }, []);
  const isSale = isBlackFridayProduct(flavor);
  const isStarter = STARTER_OFFER_LIVE && flavor === "strawberry-lemonade" && purchaseType === "starter";
  const product = PRODUCTS[flavor];
  const isPreorder = false;
  const isSubscribing = purchaseType === "subscribe";

  // The multi-pouch discount only applies to one-time purchases; a subscription
  // already carries its own 20% discount.
  const pouchTotal = isSubscribing ? qty * product.subscribePrice : oneTimePouchTotal(qty);

  // Optional Atlas Bottle add-on, only offered with the 2-pouch one-time option.
  const bottleIncluded = BOTTLE_DISCOUNT_LIVE && addBottle && !isSubscribing && qty === 2 && !customQtyOpen;
  const total = isSale ? BLACK_FRIDAY.price : isStarter ? 50 : bottleIncluded
    ? computeCartPricing([
        { slug: flavor, title: product.name, price: product.price, quantity: 2, image: null },
        { slug: "bottle", title: PRODUCTS.bottle.name, price: PRODUCTS.bottle.price, quantity: 1, image: null },
      ]).total
    : pouchTotal;

  const pouches = qty === 1 ? "1 pouch" : `${qty} pouches`;
  const offerLabel = isSale ? "1 pouch · 16 sticks" : isStarter ? "Starter kit · 2 pouches + free bottle" : isSubscribing
    ? qty === 1 ? "Subscribe & Save" : `Subscribe · ${pouches}`
    : `${pouches}${bottleIncluded ? " + bottle" : ""}`;

  const addSelectionToCart = useCallback(async () => {
    if (flavor === "strawberry-lemonade") return;
    if (process.env.NEXT_PUBLIC_ATLAS_REVIEW === "1") return;
    if (isSale) { openBlackFridayCheckout(); return; }
    if (isStarter) { addToCart("atlas-starter-kit", 1); return; }
    await addToCart(flavor, qty, isSubscribing ? frequency : undefined);
    if (bottleIncluded) await addToCart("bottle", 1);
  }, [addToCart, flavor, qty, isSubscribing, frequency, bottleIncluded, isStarter, isSale]);

  return (
    <PurchaseSelectionContext.Provider
      value={{
        flavor, setFlavor,
        purchaseType, setPurchaseType,
        frequency, setFrequency,
        qty, setQty,
        customQtyOpen, setCustomQtyOpen,
        addBottle, setAddBottle,
        isPreorder, isSubscribing, bottleIncluded, total, offerLabel,
        addSelectionToCart,
      }}
    >
      {children}
    </PurchaseSelectionContext.Provider>
  );
}

export function usePurchaseSelection() {
  const ctx = useContext(PurchaseSelectionContext);
  if (!ctx) throw new Error("usePurchaseSelection must be used within a PurchaseSelectionProvider");
  return ctx;
}
