"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { buildOneTimeCheckoutUrl } from "@/app/lib/checkoutAttribution";
import { isBlackFridayProduct } from "@/app/data/blackFriday";
import { trackMeta } from "@/app/lib/metaPixel";
import { STARTER_OFFER } from "@/app/data/starterOffer";
import { PRODUCTS } from "@/app/data/products";
import { BOTTLE_RETAIL, BOTTLE_HALF_DISCOUNT, BOTTLE_HALF_PRICE as BOTTLE_HALF_PRICE_CALC, multiPouchDiscount } from "@/app/data/pricing";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface CartItem {
  slug: string;
  title: string;
  price: number;
  quantity: number;
  image: string | null;
  subscriptionFrequency?: number;
}

interface CartContextValue {
  items: CartItem[];
  cartCount: number;
  isCartOpen: boolean;
  addToCart: (productSlug: string, qty?: number, subscriptionFrequency?: number) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, qty: number) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  checkout: () => void;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SHOPIFY_DOMAIN = "7fa7b7-42.myshopify.com";
const STORAGE_CART_KEY = "atlas_cart";

// Appstle selling plan IDs (mapped by delivery frequency in weeks)
const SELLING_PLANS: Record<number, string> = {
  2: "4014735434",
  4: "4014768202",
  6: "4014800970",
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const CartContext = createContext<CartContextValue | null>(null);

function saveCart(items: CartItem[]) {
  try { localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(items)); } catch { /* */ }
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    const saved: CartItem[] = raw ? JSON.parse(raw) : [];
    // A cart saved before a price change must not keep showing the old price:
    // re-price every line from the current catalog.
    return saved.map((item) => {
      const product = PRODUCTS[item.slug];
      if (!product) return item;
      const subscriptionFrequency = product.oneTimeOnly ? undefined : item.subscriptionFrequency;
      return { ...item, subscriptionFrequency, price: subscriptionFrequency ? product.subscribePrice : product.price };
    });
  } catch { return []; }
}

// ---------------------------------------------------------------------------
// Shopify: 2 one-time pouches unlock a half-price bottle; 3 unlock a free bottle.
export const BOTTLE_DISCOUNT_LIVE = true;

const QUALIFYING_POUCH_SLUGS = ["strawberry-lemonade", "grapefruit"];
export const BOTTLE_HALF_OFF_THRESHOLD = 2;
export const BOTTLE_FREE_THRESHOLD = 3;
export const BOTTLE_FULL_PRICE = BOTTLE_RETAIL;
export const BOTTLE_HALF_PRICE = BOTTLE_HALF_PRICE_CALC;

export type BottleTier = "none" | "half" | "free";

function computeBottlePromo(items: CartItem[]) {
  // Both Shopify bottle discounts are set to "One-time purchase", so only
  // one-time pouches count toward the tiers (subscription pouches do not).
  const qualifyingQty = items.reduce(
    (sum, i) => (QUALIFYING_POUCH_SLUGS.includes(i.slug) && !i.subscriptionFrequency ? sum + i.quantity : sum),
    0
  );
  const bottleInCart = items.some((i) => i.slug === "bottle" && i.quantity > 0);

  const tier: BottleTier =
    qualifyingQty >= BOTTLE_FREE_THRESHOLD ? "free"
    : qualifyingQty >= BOTTLE_HALF_OFF_THRESHOLD ? "half" : "none";

  const remainingToNextTier =
    tier === "free" ? 0
    : BOTTLE_FREE_THRESHOLD - qualifyingQty;

  return { qualifyingQty, bottleInCart, tier, remainingToNextTier };
}

// ---------------------------------------------------------------------------
// Expected automatic discounts mirror Shopify. The starter offer cannot combine
// with any other discount. Existing ATLAS2PACK and two bottle discounts
// remain available; Shopify selects the largest eligible saving. Subscription
// selling-plan prices are independent and do not qualify for one-time discounts.
function computeCartPricing(items: CartItem[]) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const oneTimePouchQty = items.reduce(
    (sum, i) => (QUALIFYING_POUCH_SLUGS.includes(i.slug) && !i.subscriptionFrequency ? sum + i.quantity : sum),
    0
  );
  const pouchOffer = multiPouchDiscount(oneTimePouchQty);
  const kitOffer = Math.round(items.filter(i => i.slug === "atlas-starter-kit").reduce((sum, i) => sum + 33.97 * i.quantity, 0) * 100) / 100;

  const { bottleInCart, tier } = computeBottlePromo(items);
  const bottleOffer =
    !BOTTLE_DISCOUNT_LIVE || !bottleInCart ? 0
    : tier === "free" ? BOTTLE_FULL_PRICE
    : tier === "half" ? BOTTLE_HALF_DISCOUNT
    : 0;

  // One discount wins, never both.
  const kitWins = kitOffer > 0 && kitOffer >= Math.max(bottleOffer, pouchOffer);
  const starterDiscount = kitWins ? kitOffer : 0;
  const bottleWins = !kitWins && bottleOffer > 0 && bottleOffer >= pouchOffer;
  const bottleDiscount = bottleWins ? bottleOffer : 0;
  const pouchDiscount = kitWins || bottleWins ? 0 : pouchOffer;

  const total = Math.round((subtotal - pouchDiscount - bottleDiscount - starterDiscount) * 100) / 100;
  // Display the kit at its actual offer price, with its saving already included.
  const kitQuantity = items.filter(i => i.slug === "atlas-starter-kit").reduce((sum, i) => sum + i.quantity, 0);
  const starterUnitDiscount = kitQuantity ? starterDiscount / kitQuantity : 0;
  const displaySubtotal = Math.round((subtotal - starterDiscount) * 100) / 100;
  return { subtotal, displaySubtotal, starterUnitDiscount, oneTimePouchQty, pouchDiscount, bottleDiscount, starterDiscount, total };
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const stored = loadCart().filter(item => (item.slug === "bottle" || (item.slug === "grapefruit" && (!item.subscriptionFrequency || !!SELLING_PLANS[item.subscriptionFrequency]))));
    const current = stored.filter(item => !isBlackFridayProduct(item.slug) && item.slug !== "atlas-starter-kit");
    if (current.length !== stored.length) saveCart(current);
    setItems(current);
  }, []);

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  // -----------------------------------------------------------------------
  // addToCart
  // -----------------------------------------------------------------------
  const addToCart = useCallback(
    (productSlug: string, qty = 1, subscriptionFrequency?: number) => {
      if (isBlackFridayProduct(productSlug) || productSlug === "atlas-starter-kit") return;
      if (productSlug !== "bottle" && productSlug !== "grapefruit") return;
      if (productSlug === "grapefruit" && subscriptionFrequency && !SELLING_PLANS[subscriptionFrequency]) return;
      const product = PRODUCTS[productSlug];
      if (!product) return;
      if (product.oneTimeOnly) subscriptionFrequency = undefined;

      const price = subscriptionFrequency ? product.subscribePrice : product.price;

      const eventPrice = price;
      // UCP checkout emits InitiateCheckout, not the legacy cart-link AddToCart.
      // Subscription carts keep the existing Shopify /cart/add event ownership.
      if (!subscriptionFrequency) trackMeta("AddToCart", {
        content_ids: [product.variantId.replace("gid://shopify/ProductVariant/", "")],
        content_type: "product", currency: "USD", value: eventPrice * qty,
        contents: [{ id: product.variantId.replace("gid://shopify/ProductVariant/", ""), quantity: qty }],
      });

      // GA4 tracking
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).gtag('event', 'add_to_cart', {
          currency: 'USD',
          value: eventPrice * qty,
          items: [{ item_id: productSlug, item_name: product.name, quantity: qty, price: eventPrice }],
        });
      }

      setItems((prev) => {
        const existing = prev.findIndex((i) => i.slug === productSlug && i.subscriptionFrequency === subscriptionFrequency);
        let next: CartItem[];

        if (existing >= 0) {
          next = prev.map((item, idx) =>
            idx === existing ? { ...item, quantity: item.quantity + qty } : item
          );
        } else {
          next = [
            ...prev,
            {
              slug: productSlug,
              title: product.packLabel ? `${product.name} — ${product.packLabel}` : product.name,
              price,
              quantity: qty,
              image: product.images[0] ?? null,
              subscriptionFrequency,
            },
          ];
        }

        saveCart(next);
        return next;
      });
      setIsCartOpen(true);
    },
    []
  );

  // -----------------------------------------------------------------------
  // removeFromCart
  // -----------------------------------------------------------------------
  const removeFromCart = useCallback((index: number) => {
    setItems((prev) => {
      const next = prev.filter((_, i) => i !== index);
      saveCart(next);
      return next;
    });
  }, []);

  // -----------------------------------------------------------------------
  // updateQuantity
  // -----------------------------------------------------------------------
  const updateQuantity = useCallback((index: number, qty: number) => {
    if (qty < 1) {
      removeFromCart(index);
      return;
    }
    setItems((prev) => {
      const next = prev.map((item, i) => (i === index ? { ...item, quantity: qty } : item));
      saveCart(next);
      return next;
    });
  }, [removeFromCart]);

  // -----------------------------------------------------------------------
  // checkout — POST hidden form to Shopify /cart/add then redirect to /checkout
  // This creates a real Shopify cart session with selling_plan attached,
  // then sends the user to standard Shopify checkout (not Shop Pay).
  // -----------------------------------------------------------------------
  const checkout = useCallback(() => {
    if (process.env.NEXT_PUBLIC_ATLAS_REVIEW === "1") return;
    if (items.length === 0 || items.some(item => item.slug !== "bottle" && (item.slug !== "grapefruit" || (!!item.subscriptionFrequency && !SELLING_PLANS[item.subscriptionFrequency])))) return;

    // GA4 tracking
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      const total = computeCartPricing(items).total;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).gtag('event', 'begin_checkout', {
        currency: 'USD',
        value: total,
        items: items.map((i) => ({ item_id: i.slug, item_name: i.title, quantity: i.quantity, price: i.price })),
      });
    }

    // A permalink replaces the one-time cart instead of appending it again on
    // repeated checkout visits. Selling-plan carts retain the existing form route.
    if (items.every(i => !i.subscriptionFrequency)) {
      const lines = items.filter(i => PRODUCTS[i.slug]).map(i =>
        `${PRODUCTS[i.slug].variantId.replace("gid://shopify/ProductVariant/", "")}:${i.quantity}`
      );
      window.location.assign(buildOneTimeCheckoutUrl(lines));
      return;
    }

    // Shopify owns InitiateCheckout and Purchase; do not double-count the handoff.

    // Build a hidden form that POSTs to Shopify's /cart endpoint
    // This is the standard way headless stores add items with selling plans
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = `https://${SHOPIFY_DOMAIN}/cart/add`;
    form.style.display = 'none';

    // Add each cart item as form fields
    // Shopify /cart/add accepts: id, quantity, selling_plan
    // For multiple items we need to use the items[] format
    let itemIndex = 0;
    for (const item of items) {
      const product = PRODUCTS[item.slug];
      if (!product) continue;
      const variantNum = product.variantId.replace('gid://shopify/ProductVariant/', '');

      const addField = (name: string, value: string) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        form.appendChild(input);
      };

      addField(`items[${itemIndex}][id]`, variantNum);
      addField(`items[${itemIndex}][quantity]`, String(item.quantity));

      if (item.subscriptionFrequency && SELLING_PLANS[item.subscriptionFrequency]) {
        addField(`items[${itemIndex}][selling_plan]`, SELLING_PLANS[item.subscriptionFrequency]);
      }

      itemIndex++;
    }

    // Tell Shopify to redirect to checkout after adding
    const returnField = document.createElement('input');
    returnField.type = 'hidden';
    returnField.name = 'return_to';
    returnField.value = '/checkout';
    form.appendChild(returnField);

    // No discount code is sent: ATLAS2PACK is an automatic Shopify discount, and
    // any customer code (e.g. the welcome code) is entered by the customer at checkout.

    console.log('[Atlas Checkout] Submitting form to /cart/add with return_to=/checkout');
    document.body.appendChild(form);
    form.submit();
  }, [items]);

  // -----------------------------------------------------------------------
  // Cart open/close/toggle
  // -----------------------------------------------------------------------
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((o) => !o), []);

  // Escape key closes cart
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isCartOpen) setIsCartOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen]);

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        openCart,
        closeCart,
        toggleCart,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}

export { computeBottlePromo, computeCartPricing };
