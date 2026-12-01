"use client";

import React, { useEffect, useRef, useState } from "react";
import s from "./blog.module.scss";

interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

interface ArticleTocProps {
  title: string;
  headings: HeadingItem[];
}

/**
 * Sticky, scrollable Table of Contents with deterministic rAF scroll-spy:
 * - Single source of truth (no IntersectionObserver vs scroll-listener fighting).
 * - Locks scroll-spy briefly after clicking a TOC item so smooth page scrolling
 *   never bounces the active highlight through intermediate headings.
 * - Auto-scrolls the TOC panel only when overflowing and not actively hovered.
 */
export function ArticleToc({ title, headings }: ArticleTocProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || "");
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const isHoveredRef = useRef(false);
  const clickLockUntilRef = useRef(0);

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      if (Date.now() < clickLockUntilRef.current) return;

      const offset = 132;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If scrolled to the very bottom of the article, highlight the last heading
      if (docHeight - scrollBottom <= 24) {
        const lastId = elements[elements.length - 1].id;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id;
        } else {
          break;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [headings]);

  // Keep the active TOC link visible inside the TOC scroll container (only if needed)
  useEffect(() => {
    if (isHoveredRef.current) return;

    const container = navRef.current;
    const activeLink = linkRefs.current[activeId];
    if (!container || !activeLink) return;

    // Skip if the TOC panel does not overflow vertically
    if (container.scrollHeight <= container.clientHeight + 2) return;

    const cRect = container.getBoundingClientRect();
    const lRect = activeLink.getBoundingClientRect();
    const padding = 32;

    if (lRect.top < cRect.top + padding || lRect.bottom > cRect.bottom - padding) {
      const deltaTop = lRect.top - cRect.top;
      const targetTop =
        container.scrollTop + deltaTop - container.clientHeight / 2 + lRect.height / 2;

      container.scrollTo({
        top: Math.max(0, Math.min(targetTop, container.scrollHeight - container.clientHeight)),
        behavior: "smooth",
      });
    }
  }, [activeId]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    clickLockUntilRef.current = Date.now() + 750;
    setActiveId(id);

    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 96);
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  if (headings.length === 0) return null;

  return (
    <aside
      ref={navRef}
      className={s.tocCard}
      aria-label={title}
      onPointerEnter={() => {
        isHoveredRef.current = true;
      }}
      onPointerLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <h3>{title}</h3>
      <ul>
        {headings.map((h) => {
          const isActive = h.id === activeId;
          return (
            <li key={h.id} style={{ paddingLeft: h.level === 3 ? "12px" : 0 }}>
              <a
                ref={(el) => {
                  linkRefs.current[h.id] = el;
                }}
                href={`#${h.id}`}
                aria-current={isActive ? "location" : undefined}
                className={isActive ? s.tocActive : ""}
                onClick={(e) => handleLinkClick(e, h.id)}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
