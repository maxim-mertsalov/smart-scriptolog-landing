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
 * Sticky, scrollable Table of Contents that tracks the active section as you read
 * and automatically keeps the current heading scrolled into view inside the TOC panel.
 */
export function ArticleToc({ title, headings }: ArticleTocProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || "");
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost visible heading intersecting the upper reading zone
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-90px 0px -65% 0px",
        threshold: [0, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Also update on scroll fallback so fast scrolling always tracks the last passed heading
    const onScroll = () => {
      const offset = 130;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [headings]);

  // Smoothly auto-scroll the TOC container itself when the active heading moves out of view
  useEffect(() => {
    const container = navRef.current;
    const activeLink = linkRefs.current[activeId];
    if (!container || !activeLink) return;

    const cRect = container.getBoundingClientRect();
    const lRect = activeLink.getBoundingClientRect();
    const padding = 28;

    if (lRect.top < cRect.top + padding || lRect.bottom > cRect.bottom - padding) {
      const targetTop =
        activeLink.offsetTop - container.clientHeight / 2 + activeLink.clientHeight / 2;
      container.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
    }
  }, [activeId]);

  if (headings.length === 0) return null;

  return (
    <aside ref={navRef} className={s.tocCard} aria-label={title}>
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
                onClick={() => setActiveId(h.id)}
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
