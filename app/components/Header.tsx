"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import { useSignupPopup } from "@/app/components/SignupPopup";
import { useHolidayOffer } from "@/app/lib/holidayOffer";


const NAV_LINKS: { label: string; href: string }[] = [];

interface Announcement {
  lead: string;
  detail: string;
  /** Single-line version for phones. */
  short: string;
  href?: string;
  /** Opens the 10% signup popup. */
  signup?: boolean;
}

const HOLIDAY_ANNOUNCEMENT: Announcement = {
  lead: "A little holiday cheer: 15% off Grapefruit",
  detail: "Through Dec 31 · Applied at checkout",
  short: "15% off Grapefruit · Through Dec 31",
  href: "/products/grapefruit",
};

const ANNOUNCEMENTS: Announcement[] = [
  {
    lead: "Grapefruit Zest just dropped",
    detail: "Shop now",
    short: "Grapefruit Zest just dropped. Shop now.",
    href: "/products/grapefruit",
  },
  {
    lead: "Free shipping",
    detail: "with Subscribe & Save",
    short: "Free shipping with Subscribe & Save",
    href: "/shipping",
  },
  {
    lead: "Unlock 10% off",
    detail: "Join the Atlas list for your first-order offer",
    short: "Join the Atlas list for a 10% offer",
    signup: true,
  },
  {
    lead: "Made in USA",
    detail: "Third-party tested · zero sugar",
    short: "Made in USA · Third-party tested",
    href: "/#science",
  },
  {
    lead: "Inside every stick",
    detail: "Grapefruit electrolytes · 16 sticks per pouch",
    short: "Grapefruit · 16 sticks per pouch",
    href: "/#products",
  },
  {
    lead: "30-day guarantee",
    detail: "Not happy? Get in touch within 30 days",
    short: "30-day satisfaction guarantee",
    href: "/shipping",
  },
  {
    lead: "New",
    detail: "The Atlas Performance Bottle · 26 oz, leak-free, BPA-free",
    short: "New: the Atlas Performance Bottle",
    href: "/products/bottle",
  },
];

export default function Header() {
  const { cartCount, toggleCart } = useCart();
  const { openSignup } = useSignupPopup();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const holidayOffer = useHolidayOffer();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [solid, setSolid] = useState(!isHome);
  const [headerTop, setHeaderTop] = useState(36);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [announcementPaused, setAnnouncementPaused] = useState(false);
  const lastScrollY = useRef(0);
  const announcementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (announcementPaused || holidayOffer) return;
    const id = setInterval(() => {
      setAnnouncementIndex((i) => (i + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(id);
  }, [announcementPaused, holidayOffer]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const barHeight = announcementRef.current?.offsetHeight ?? 36;
      setHeaderTop(Math.max(0, barHeight - currentY));

      if (!isHome) {
        setSolid(true);
        setHeaderVisible(true);
        return;
      }

      setSolid(currentY > 50);

      if (currentY < 60) {
        setHeaderVisible(true);
      } else if (currentY > lastScrollY.current) {
        setHeaderVisible(false);
      } else {
        setHeaderVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const headerClass = [
    "header",
    headerVisible ? "" : "header--hidden",
    solid ? "header--solid" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {/* Announcement Bar */}
      <div
        className="announcement-bar"
        role="region"
        aria-label="Announcements"
        aria-live="off"
        ref={announcementRef}
        onMouseEnter={() => setAnnouncementPaused(true)}
        onMouseLeave={() => setAnnouncementPaused(false)}
        onFocus={() => setAnnouncementPaused(true)}
        onBlur={() => setAnnouncementPaused(false)}
      >
        {(() => {
          const current = holidayOffer ? HOLIDAY_ANNOUNCEMENT : ANNOUNCEMENTS[announcementIndex];
          const content = (
            <span key={announcementIndex} className="announcement-bar__text">
              <span className="announcement-bar__full">
                <strong>{current.lead}</strong> <span className="announcement-bar__detail">{current.detail}</span>
              </span>
              <span className="announcement-bar__short">{current.short}</span>
            </span>
          );
          return current.signup ? (
            <button className="announcement-bar__inner announcement-bar__btn" onClick={openSignup} type="button">
              {content}
            </button>
          ) : (
            <Link className="announcement-bar__inner announcement-bar__btn" href={current.href ?? "/"}>
              {content}
            </Link>
          );
        })()}
        {!holidayOffer && <div className="announcement-bar__dots">
          {ANNOUNCEMENTS.map((a, i) => (
            <button
              key={a.lead}
              type="button"
              className={`announcement-bar__dot${i === announcementIndex ? " active" : ""}`}
              aria-label={`Show announcement ${i + 1}: ${a.lead}`}
              onClick={() => setAnnouncementIndex(i)}
            />
          ))}
        </div>}
      </div>

      {/* Header */}
      <header className={headerClass} role="banner" style={{ top: headerTop }}>
        <nav className="header__nav" aria-label="Main navigation">
          <Link href="/" className="header__logo" aria-label="Atlas Hydration Home">
            <img
              src="/logo.svg"
              alt="Atlas Hydration"
              className="header__logo-img"
              height={34}
            />
          </Link>

          <div className="header__links">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="header__link">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="header__right">
            <button
              className="header__icon js-cart-toggle"
              aria-label="Shopping cart"
              onClick={toggleCart}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </button>
          </div>

          <button
            className={`header__hamburger${mobileMenuOpen ? " active" : ""}`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu${mobileMenuOpen ? " active" : ""}`}
          aria-hidden={!mobileMenuOpen}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={closeMobileMenu}
            >
              {link.label}
            </Link>
          ))}
          <button
            className="js-cart-toggle"
            onClick={() => {
              closeMobileMenu();
              toggleCart();
            }}
          >
            Cart{cartCount > 0 ? ` (${cartCount})` : ""}
          </button>
        </div>
      </header>
    </>
  );
}
