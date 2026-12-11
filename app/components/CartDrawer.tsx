"use client";

import { useCart, computeBottlePromo, computeCartPricing, BOTTLE_DISCOUNT_LIVE, BOTTLE_HALF_PRICE, BOTTLE_FULL_PRICE } from "@/app/context/CartContext";
import { BOTTLE_HALF_DISCOUNT, multiPouchDiscount, MULTI_POUCH_DISCOUNT_PER_POUCH } from "@/app/data/pricing";
import { STARTER_OFFER } from "@/app/data/starterOffer";
import { GRAPEFRUIT_STARTER, PRODUCTS } from "@/app/data/products";
import CartRewardsBar from "@/app/components/CartRewardsBar";

const bottle = PRODUCTS.bottle;

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    checkout,
    addToCart,
  } = useCart();

  const { qualifyingQty, bottleInCart, tier } = computeBottlePromo(items);
  const {
    displaySubtotal,
    starterUnitDiscount,
    pouchDiscount: twoPackDiscountAmount,
    bottleDiscount: bottleDiscountAmount,
    total: estimatedTotal,
  } = computeCartPricing(items);
  const hasSubscription = items.some((i) => i.subscriptionFrequency);
  const totalDiscountAmount = twoPackDiscountAmount + bottleDiscountAmount;
  const hasStarter = items.some(i => i.slug === "atlas-starter-kit");
  const showBottleOffer = !hasStarter && BOTTLE_DISCOUNT_LIVE && tier !== "none" && !bottleInCart &&
    (tier === "free" ? BOTTLE_FULL_PRICE : BOTTLE_HALF_DISCOUNT) >= multiPouchDiscount(qualifyingQty);
  const withBottle = showBottleOffer ? computeCartPricing([
    ...items, { slug: "bottle", title: bottle.name, price: bottle.price, quantity: 1, image: null },
  ]).total : null;

  return (
    <div
      className={`cart-drawer${isCartOpen ? " cart-drawer--open" : ""}`}
      aria-hidden={!isCartOpen}
    >
      {/* Overlay */}
      <div className="cart-drawer__overlay" onClick={closeCart} />

      {/* Panel */}
      <div className="cart-drawer__panel">
        {/* Header */}
        <div className="cart-drawer__header">
          <h2>Your Cart</h2>
          <button
            className="cart-drawer__close"
            onClick={closeCart}
            aria-label="Close cart"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-spinner" />
              <p>Your cart is empty</p>
              <a
                href="/#products"
                className="btn btn--outline btn--sm"
                onClick={closeCart}
              >
                Shop Now
              </a>
            </div>
          ) : (
            <>
              {items.map((item, index) => (
                <div className="cart-item" key={`${item.slug}-${index}`}>
                  {item.image && (
                    <div className="cart-item__image">
                      <img src={item.image} alt={item.title} onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    </div>
                  )}
                  <div className="cart-item__info">
                    <h4 className="cart-item__title">{item.title}</h4>
                    <p className="cart-item__price">
                      ${(item.price - (item.slug === "atlas-starter-kit" ? starterUnitDiscount : 0)).toFixed(2)}
                      {item.slug === "atlas-starter-kit" && starterUnitDiscount > 0 && (
                        <>
                          <s className="cart-item__separate-value">${STARTER_OFFER.separateValue.toFixed(2)}</s>
                          <span className="cart-item__saving">Save ${starterUnitDiscount.toFixed(2)}</span>
                        </>
                      )}
                      {BOTTLE_DISCOUNT_LIVE && item.slug === "bottle" && tier !== "none" && bottleDiscountAmount > 0 && (
                        <span className="cart-item__discount-tag">
                          {tier === "free" ? "FREE" : "50% OFF"}
                        </span>
                      )}
                    </p>
                    {item.slug === "atlas-starter-kit" && starterUnitDiscount > 0 && <p className="cart-item__value-caption">Value when purchased separately · per kit</p>}
                    {item.slug === "atlas-starter-kit" && <p className="cart-item__bundle">2 × 16-stick Strawberry Lemonade pouches + 1 Atlas bottle</p>}
                    {item.slug === GRAPEFRUIT_STARTER.slug && (
                      <p className="cart-item__bundle">2 Grapefruit Zest pouches + 1 Atlas bottle</p>
                    )}
                    {item.subscriptionFrequency && (
                      <p className="cart-item__subscription">
                        Subscription · Every {item.subscriptionFrequency} weeks
                      </p>
                    )}
                  </div>
                  <div className="cart-item__actions">
                    <div className="cart-item__qty">
                      <button
                        className="cart-item__qty-btn"
                        aria-label={`Decrease ${item.title} quantity`}
                        onClick={() =>
                          updateQuantity(index, item.quantity - 1)
                        }
                      >
                        &minus;
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="cart-item__qty-btn"
                        aria-label={`Increase ${item.title} quantity`}
                        onClick={() =>
                          updateQuantity(index, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="cart-item__remove"
                      onClick={() => removeFromCart(index)}
                      aria-label="Remove item"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}

              {/* Standard shipping threshold mirrors the Shopify rate. */}
              <CartRewardsBar subtotal={estimatedTotal} qualifyingQty={qualifyingQty} tier={tier} hasSubscription={hasSubscription} />

              {showBottleOffer && withBottle !== null && (
                <div className="cart-promo cart-promo--unlocked">
                  <div className="cart-promo__bottle-card">
                    {bottle.images[0] && (
                      <img className="cart-promo__bottle-img" src={bottle.images[0]} alt={bottle.name} />
                    )}
                    <div className="cart-promo__bottle-info">
                      <span className="cart-promo__bottle-name">
                        {bottle.name}
                        <span className="cart-item__discount-tag">{tier === "free" ? "FREE" : "50% OFF"}</span>
                      </span>
                      <span className="cart-promo__bottle-price">
                        <span className="cart-promo__bottle-price-original">${BOTTLE_FULL_PRICE.toFixed(2)}</span>{" "}
                        {tier === "free" ? "FREE" : `$${BOTTLE_HALF_PRICE.toFixed(2)}`}
                      </span>
                      <small>Cart with bottle: ${withBottle.toFixed(2)}. Offers don’t stack.</small>
                    </div>
                    <button
                      type="button"
                      className="cart-promo__bottle-btn"
                      onClick={() => addToCart("bottle", 1)}
                    >
                      {tier === "free" ? "Add Free Bottle" : "Add Bottle"}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div
          className="cart-drawer__footer"
          style={{ display: items.length === 0 ? "none" : "block" }}
        >
          {totalDiscountAmount > 0 ? (
            <>
              <div className="cart-drawer__line">
                <span>Subtotal</span>
                <span>${displaySubtotal.toFixed(2)}</span>
              </div>
              {twoPackDiscountAmount > 0 && (
                <div className="cart-drawer__line cart-drawer__line--discount">
                  <span>Pouch savings (${MULTI_POUCH_DISCOUNT_PER_POUCH.toFixed(2)} each)</span>
                  <span>&minus;${twoPackDiscountAmount.toFixed(2)}</span>
                </div>
              )}
              {bottleDiscountAmount > 0 && (
                <div className="cart-drawer__line cart-drawer__line--discount">
                  <span>{tier === "free" ? "Free bottle" : "Bottle discount"}</span>
                  <span>&minus;${bottleDiscountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="cart-drawer__total">
                <span>Total</span>
                <span>${estimatedTotal.toFixed(2)}</span>
              </div>
            </>
          ) : (
            <div className="cart-drawer__total">
              <span>Total</span>
              <span>${displaySubtotal.toFixed(2)}</span>
            </div>
          )}
          <button
            className="btn btn--primary btn--full"
            onClick={checkout}
          >
            Checkout
          </button>
          <p className="cart-drawer__note">
            See shipping, tax and discounts at checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
