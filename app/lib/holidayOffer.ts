"use client";

import { useEffect, useState } from "react";

// Match the live Shopify automatic discount's exact UTC window.
export const HOLIDAY_OFFER_START = Date.parse("2026-12-25T20:32:00Z");
export const HOLIDAY_OFFER_END = Date.parse("2027-01-01T04:59:59Z");

export function isHolidayOfferActive(now = Date.now()): boolean {
  return now >= HOLIDAY_OFFER_START && now < HOLIDAY_OFFER_END;
}

// Static builds may remain cached over New Year. Determine eligibility on the
// browser and refresh it when the tab resumes or the window ends.
export function useHolidayOffer(): boolean {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const refresh = () => setActive(isHolidayOfferActive());
    refresh();
    const timer = window.setInterval(refresh, 1000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return active;
}
