"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useScrollLock } from "@/hooks/useScrollLock";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  showTitleInHeader?: boolean;
  maxWidth?: number;
  children: React.ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  showTitleInHeader = false,
  maxWidth = 520,
  children,
}: ModalProps) {
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={title || "Dialog"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1200,
            background: "rgba(3, 8, 22, 0.84)",
            backdropFilter: "blur(6px)",
            display: "grid",
            placeItems: "center",
            padding: "20px",
            overflowY: "auto",
          }}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth,
              position: "relative",
              background: "#0b183b",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderRadius: "18px",
              padding: "22px 24px 26px",
              boxShadow: "0 24px 64px rgba(0, 0, 0, 0.55)",
            }}
          >
            {/* Dedicated header bar ensures video embeds or images NEVER overlap the close button */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: showTitleInHeader && title ? "space-between" : "flex-end",
                gap: "14px",
                marginBottom: showTitleInHeader ? "14px" : "6px",
                position: "relative",
                zIndex: 10,
              }}
            >
              {showTitleInHeader && title && (
                <h3 style={{ fontSize: "19px", fontWeight: 700, margin: 0 }}>{title}</h3>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.09)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "grid",
                  placeItems: "center",
                  color: "#e2e8f0",
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
