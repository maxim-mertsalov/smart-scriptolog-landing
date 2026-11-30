"use client";

import { useEffect } from "react";

/**
 * Locks page scroll while compensating for the scrollbar width so opening modals
 * or drawers never causes horizontal page jitter/shifting.
 */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked || typeof window === "undefined") return;

    const docEl = document.documentElement;
    const body = document.body;
    const scrollbarWidth = Math.max(0, window.innerWidth - docEl.clientWidth);

    const prevHtmlOverflow = docEl.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    docEl.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
      docEl.style.setProperty("--scrollbar-comp", `${scrollbarWidth}px`);
    }

    return () => {
      docEl.style.overflow = prevHtmlOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
      docEl.style.setProperty("--scrollbar-comp", "0px");
    };
  }, [locked]);
}
