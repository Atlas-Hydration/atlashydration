"use client";

import { useState, useRef, useCallback } from "react";
import { usePurchaseSelection } from "@/app/context/PurchaseSelectionContext";
import StrawberryGallery from "@/app/components/StrawberryGallery";
import flavorStyles from "@/app/components/StrawberryProduct.module.css";
import PurchaseOptions from "@/app/components/PurchaseOptions";
import buyStyles from "@/app/components/GrapefruitPurchase.module.css";
import GrapefruitStarterPack from "./GrapefruitStarterPack";
import { resizeShopify, shopifySrcSet } from "@/app/lib/images";
import { useHolidayOffer } from "@/app/lib/holidayOffer";

import { grapefruitTotal } from "@/app/data/grapefruitComparison";

const images = [
  { src: "/images/products/grapefruit/atlas-grapefruit-limestone-customer.jpg", alt: "Atlas Grapefruit pouch and stick pack on limestone" },
    { src: "/images/products/grapefruit/atlas-grapefruit-limestone-back-review.jpg", alt: "Back-of-pouch studio render" },
    { src: "/images/products/grapefruit/atlas-grapefruit-lifestyle-customer-review.jpg", alt: "Atlas Grapefruit pouch, stick pack, and bottle on a sunlit stone table" },
  { src: "/images/products/grapefruit/atlas-grapefruit-supplement-facts.webp", alt: "Grapefruit Supplement Facts: 20 calories, 5 g carbohydrates, and 5 mg vitamin B5 per stick" },
];
export default function FeaturedProduct() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  // The selection lives in PurchaseSelectionContext so the sticky bar and the
  // bottom Order button add exactly what is selected here.
  const {
    flavor, setFlavor, purchaseType, setPurchaseType, addSelectionToCart,
    frequency, setFrequency,
    qty, setQty,
    customQtyOpen, setCustomQtyOpen,
    addBottle, setAddBottle,
  } = usePurchaseSelection();
  const strawberry = flavor === "strawberry-lemonade";
  const holidayOffer = useHolidayOffer();
  const dragStartX = useRef(0);
  const mobileGrapefruitButton = useRef<HTMLButtonElement>(null);
  const desktopGrapefruitButton = useRef<HTMLButtonElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((idx: number) => {
    setCurrentSlide(idx);
    setDragOffset(0);
    setIsDragging(false);
  }, []);

  const prev = useCallback(() => goTo(currentSlide === 0 ? images.length - 1 : currentSlide - 1), [currentSlide, goTo]);
  const next = useCallback(() => goTo(currentSlide === images.length - 1 ? 0 : currentSlide + 1), [currentSlide, goTo]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
    setIsDragging(true);
    setDragOffset(0);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - dragStartX.current;
    setDragOffset(dx);
  }, [isDragging]);

  const handleTouchEnd = useCallback(() => {
    if (!isDragging) return;
    const width = galleryRef.current?.offsetWidth || 375;
    const threshold = width * 0.15;
    if (dragOffset < -threshold) {
      next();
    } else if (dragOffset > threshold) {
      prev();
    } else {
      setDragOffset(0);
      setIsDragging(false);
    }
  }, [isDragging, dragOffset, next, prev]);

  const translateX = -currentSlide * 100 + (isDragging ? (dragOffset / (galleryRef.current?.offsetWidth || 375)) * 100 : 0);

  const selectors = (mobile: boolean) => (
    <div className={flavorStyles.selectors} role="group" aria-label="Choose your flavor">
      <button ref={mobile ? mobileGrapefruitButton : desktopGrapefruitButton} type="button" aria-pressed={!strawberry} onClick={() => { if (strawberry) setFlavor("grapefruit"); }}>Grapefruit</button>
      <button type="button" aria-pressed={strawberry} onClick={() => { if (!strawberry) setFlavor("strawberry-lemonade"); }}>Strawberry Lemonade</button>
    </div>
  );

  return (
    <section className="featured-product" id="products" aria-label="Featured Product">
      <span id="closeout-bundles" aria-hidden="true" />
      <div className="container">
        <div className={flavorStyles.mobileSelectors}>{selectors(true)}</div>
        <div className="featured-product__grid">
          {/* Gallery */}
          <div className="featured-product__image">
            {strawberry ? <StrawberryGallery /> : <div className="fp-gallery">
              <div
                className="fp-gallery__main"
                ref={galleryRef}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <div
                  className="fp-gallery__track"
                  style={{
                    transform: `translateX(${translateX}%)`,
                    transition: isDragging ? "none" : "transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    willChange: "transform",
                  }}
                >
                  {images.map((img, i) => (
                    <div className="fp-gallery__slide-wrap" key={i}>
                      <img
                        className="fp-gallery__slide-img"
                        src={resizeShopify(img.src, 800)}
                        srcSet={shopifySrcSet(img.src)}
                        sizes="(max-width: 900px) 100vw, 560px"
                        alt={img.alt}
                        loading={i === 0 ? "eager" : "lazy"}
                        decoding="async"
                        draggable={false}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <button className="fp-gallery__arrow fp-gallery__arrow--prev" aria-label="Previous image" onClick={prev}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button className="fp-gallery__arrow fp-gallery__arrow--next" aria-label="Next image" onClick={next}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
              </button>
              <div className="fp-gallery__dots">
                {images.map((_, i) => (
                  <button
                    key={i}
                    className={`fp-gallery__dot${i === currentSlide ? " active" : ""}`}
                    onClick={() => goTo(i)}
                    aria-label={`Image ${i + 1}`}
                  />
                ))}
              </div>
              <div className="fp-gallery__thumbs">
                {images.map((img, i) => (
                  <button
                    key={i}
                    className={`fp-gallery__thumb${i === currentSlide ? " active" : ""}`}
                    onClick={() => goTo(i)}
                    aria-label={`Image ${i + 1}`}
                  >
                    <img src={resizeShopify(img.src, 160)} alt={img.alt} loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
              {currentSlide === 3 && <p className="fp-gallery__label-note" style={{marginTop:12, fontSize:".94rem", lineHeight:1.45, color:"#514944"}}><a style={{textDecoration:"underline", color:"inherit"}} href="/images/products/grapefruit/atlas-grapefruit-printed-facts.jpg">View the printed label</a></p>}
            </div>}
          </div>

          {/* Info */}
          <div className="featured-product__info">
            <div className={flavorStyles.desktopSelectors}>{selectors(false)}</div>
            {strawberry ? <>
              <p className="featured-product__eyebrow">Daily Hydration</p>
              <h2 className="featured-product__title">Strawberry Lemonade<br />Electrolyte Mix</h2>
              <p className="featured-product__subtitle">Strawberry meets classic lemonade in a zero-sugar electrolyte mix. 16 sticks per pouch.</p>
              <div className={flavorStyles.status}>
                <strong role="status">Out of stock</strong>
                <p>You made Strawberry Lemonade a fan favorite. We’re already working on new flavors, and Grapefruit Zest is here now.</p>
                <button type="button" className={flavorStyles.flavorLink} onClick={() => {
                  setFlavor("grapefruit");
                  requestAnimationFrame(() => {
                    const mobileButton = mobileGrapefruitButton.current;
                    (mobileButton?.offsetWidth ? mobileButton : desktopGrapefruitButton.current)?.focus();
                  });
                }}>Try Grapefruit Zest</button>
              </div>
            </> : <>
            <p className="featured-product__eyebrow">New flavor</p>
            <h2 className="featured-product__title">Grapefruit<br />Electrolyte Mix</h2>
            <p className="featured-product__subtitle">A clean, refreshing twist on daily hydration. 16 sticks per pouch.</p>
            <p className={buyStyles.formulaProof}>{grapefruitTotal} electrolytes <span aria-hidden="true">·</span> Zero sugar <span aria-hidden="true">·</span> 5 vitamins</p>
            <PurchaseOptions
              slug="grapefruit"
              purchaseType={purchaseType}
              onPurchaseTypeChange={setPurchaseType}
              qty={qty}
              onQtyChange={setQty}
              customQtyOpen={customQtyOpen}
              onCustomQtyOpenChange={setCustomQtyOpen}
              frequency={frequency}
              onFrequencyChange={setFrequency}
              addBottle={addBottle}
              onAddBottleChange={setAddBottle}
            />

            {holidayOffer && purchaseType === "onetime" && (
              <p style={{ margin: "12px 0 0", padding: "10px 12px", border: "1px solid #e8d7d1", borderRadius: 10, background: "#fbf6f3", color: "#773b35", fontSize: ".82rem", lineHeight: 1.45 }}>
                <strong>15% off through Dec 31.</strong> Automatically applied at checkout on one-time Grapefruit pouches.
              </p>
            )}
            <div className={buyStyles.actionRow}>
              <span className={buyStyles.selectionSummary}>
                {qty} {qty === 1 ? "pouch" : "pouches"}
                {purchaseType === "subscribe" ? ` · Every ${frequency} weeks` : " · One-time"}
              </span>
              <button type="button" className={buyStyles.addButton} onClick={() => void addSelectionToCart()}>
                {purchaseType === "subscribe" ? "Add subscription to cart" : "Add to cart"}
              </button>
            </div>
            <GrapefruitStarterPack />
            </>}
          </div>
        </div>
      </div>
    </section>
  );
}
