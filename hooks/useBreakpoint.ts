"use client";

import { useState, useEffect, useCallback } from "react";

type Breakpoint = "mobile" | "tablet" | "laptop" | "desktop";

const BREAKPOINTS: Record<Breakpoint, number> = {
  mobile:  0,
  tablet:  768,
  laptop:  1024,
  desktop: 1440,
};

function getBreakpoint(w: number): Breakpoint {
  if (w >= BREAKPOINTS.desktop) return "desktop";
  if (w >= BREAKPOINTS.laptop)  return "laptop";
  if (w >= BREAKPOINTS.tablet)  return "tablet";
  return "mobile";
}

export interface BreakpointState {
  breakpoint: Breakpoint;
  isDesktop:  boolean;   // >= 1440
  isLaptop:   boolean;   // >= 1024
  isTablet:   boolean;   // >= 768
  isMobile:   boolean;   // < 768
}

export function useBreakpoint(): BreakpointState {
  const [bp, setBp] = useState<Breakpoint>("desktop"); // SSR default

  const update = useCallback(() => {
    setBp(getBreakpoint(window.innerWidth));
  }, []);

  useEffect(() => {
    update(); // set on mount
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [update]);

  return {
    breakpoint: bp,
    isDesktop:  bp === "desktop",
    isLaptop:   bp === "laptop" || bp === "desktop",
    isTablet:   bp === "tablet" || bp === "laptop" || bp === "desktop",
    isMobile:   bp === "mobile",
  };
}
