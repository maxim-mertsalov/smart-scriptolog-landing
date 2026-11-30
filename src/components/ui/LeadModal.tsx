"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Modal } from "./Modal";
import { useLeadForm } from "@/hooks/useLeadForm";
import type { Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { LeadRequestPayload } from "@/types/cms";

interface LeadModalProps {
  open: boolean;
  onClose: () => void;
  lang: Locale;
  t: Dictionary["modal"];
  source: LeadRequestPayload["source"];
  serviceOrPlan?: string;
  customNote?: string;
}

/**
 * Splits "Training: 4 hours / online (240$)" into `{ label, price }`
 * so the price renders cleanly on the right without ugly 2-line pill wrapping.
 */
function parseServiceLabel(raw?: string): { label: string; price?: string } {
  if (!raw) return { label: "" };
  const match = raw.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  if (match) {
    return { label: match[1].trim(), price: match[2].trim() };
  }
  return { label: raw };
}

export function LeadModal({
  open,
  onClose,
  lang,
  t,
  source,
  serviceOrPlan,
  customNote,
}: LeadModalProps) {
  const { isSubmitting, isSuccess, isError, errorMessage, submit, reset } = useLeadForm();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        reset();
        setName("");
        setPhone("");
        setWebsite("");
      }, 220);
      return () => clearTimeout(timer);
    }
  }, [open, reset]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submit({
      source,
      name,
      phone,
      serviceOrPlan,
      locale: lang,
      website,
    });
  }

  const parsedService = parseServiceLabel(serviceOrPlan);

  return (
    <Modal open={open} onClose={onClose} title={t.h3} showTitleInHeader={!isSuccess}>
      {isSuccess ? (
        <div style={{ textAlign: "center", padding: "12px 8px" }}>
          <CheckCircle2
            size={48}
            color="#34d399"
            style={{ margin: "0 auto 14px", display: "block" }}
          />
          <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>
            {t.thanksH}
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "20px" }}>
            {t.thanksP}
          </p>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            OK
          </button>
        </div>
      ) : (
        <div>
          {parsedService.label && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "11px 14px",
                borderRadius: "12px",
                background: "rgba(46, 168, 95, 0.13)",
                border: "1px solid rgba(46, 168, 95, 0.35)",
                marginBottom: "14px",
              }}
            >
              <span
                style={{
                  fontSize: "13.5px",
                  fontWeight: 600,
                  color: "#e2f7ec",
                  lineHeight: 1.4,
                }}
              >
                {parsedService.label}
              </span>
              {parsedService.price && (
                <span
                  style={{
                    flexShrink: 0,
                    whiteSpace: "nowrap",
                    padding: "4px 10px",
                    borderRadius: "8px",
                    background: "rgba(46, 168, 95, 0.28)",
                    color: "#6ee7b7",
                    fontSize: "13.5px",
                    fontWeight: 800,
                  }}
                >
                  {parsedService.price}
                </span>
              )}
            </div>
          )}

          <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginBottom: "18px" }}>
            {customNote || t.desc}
          </p>

          <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px" }}>
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="modal-website">Website</label>
              <input
                id="modal-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="modal-name">{t.nameLabel}</label>
              <input
                id="modal-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
              />
            </div>

            <div className="field-group">
              <label htmlFor="modal-phone">{t.phoneLabel}</label>
              <input
                id="modal-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
              />
            </div>

            {isError && errorMessage && (
              <div
                role="alert"
                aria-live="polite"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  background: "rgba(248, 113, 113, 0.14)",
                  border: "1px solid rgba(248, 113, 113, 0.35)",
                  color: "#fca5a5",
                  fontSize: "13px",
                }}
              >
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
              style={{ width: "100%", marginTop: "4px" }}
            >
              {isSubmitting ? t.submitting : t.btn}
            </button>
          </form>
        </div>
      )}
    </Modal>
  );
}
