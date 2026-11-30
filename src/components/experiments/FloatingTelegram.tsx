"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, MessageCircle, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { trackEvent } from "@/lib/analytics";
import s from "./experiments.module.scss";

const CHANNELS = [
  {
    id: "telegram",
    label: "Telegram",
    href: siteConfig.contacts.telegramUrl,
    bg: "linear-gradient(135deg, #0088cc, #229ed9)",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/380962809656",
    bg: "linear-gradient(135deg, #16a34a, #25d366)",
  },
  {
    id: "viber",
    label: "Viber",
    href: "viber://chat?number=%2B380962809656",
    bg: "linear-gradient(135deg, #665cac, #7c6fd6)",
  },
  {
    id: "phone",
    label: siteConfig.contacts.phoneDisplay,
    href: siteConfig.contacts.phoneHref,
    bg: "linear-gradient(135deg, #1f6f40, #2ea85f)",
  },
] as const;

export function FloatingTelegram({ label }: { label: string }) {
  const { flags } = useFeatureFlags();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (flags.floatingContactMode === "off") return null;

  if (flags.floatingContactMode === "telegram") {
    return (
      <a
        href={siteConfig.contacts.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={`${s.floatingTg} ${flags.floatingContactCompact ? s.compactFab : ""}`}
        onClick={() => trackEvent("contact_fab_click", { channel: "telegram" })}
      >
        <Send size={20} />
        {!flags.floatingContactCompact && <span>{label}</span>}
      </a>
    );
  }

  return (
    <div ref={rootRef} className={s.multichatWrap}>
      {open && (
        <div className={s.multichatMenu} role="menu">
          {CHANNELS.map((ch) => (
            <a
              key={ch.id}
              href={ch.href}
              target={ch.id === "phone" || ch.id === "viber" ? undefined : "_blank"}
              rel={ch.id === "phone" || ch.id === "viber" ? undefined : "noopener noreferrer"}
              className={s.multichatItem}
              onClick={() => {
                trackEvent("contact_fab_click", { channel: ch.id });
                setOpen(false);
              }}
            >
              <span className={s.multichatDot} style={{ background: ch.bg }}>
                {ch.id === "phone" ? (
                  <Phone size={15} color="#fff" />
                ) : ch.id === "telegram" ? (
                  <Send size={14} color="#fff" />
                ) : (
                  <MessageCircle size={15} color="#fff" />
                )}
              </span>
              <span>{ch.label}</span>
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        className={`${s.multichatTrigger} ${flags.floatingContactCompact || open ? s.compactFab : ""}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && !flags.floatingContactCompact && <span>{label}</span>}
      </button>
    </div>
  );
}
