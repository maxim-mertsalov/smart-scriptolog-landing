"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";
import { localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { useReviewSubmit } from "@/hooks";

interface LeaveReviewStandaloneFormProps {
  lang: Locale;
  t: Dictionary["reviews"];
}

export function LeaveReviewStandaloneForm({ lang, t }: LeaveReviewStandaloneFormProps) {
  const { isSubmitting, isSuccess, isError, errorMessage, submit } = useReviewSubmit();
  const [authorName, setAuthorName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [serviceTag, setServiceTag] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submit({
      authorName,
      company: company || undefined,
      role: role || undefined,
      serviceTag: serviceTag || undefined,
      rating,
      text,
      locale: lang,
      website,
    });
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <Link
        href={localizePath(lang, "/reviews")}
        className="btn btn-ghost"
        style={{ marginBottom: "16px", paddingLeft: 0 }}
      >
        <ArrowLeft size={16} />
        <span>{t.btn}</span>
      </Link>

      <div className="card-surface" style={{ padding: "34px" }}>
        {isSuccess ? (
          <div style={{ textAlign: "center", padding: "20px 8px" }}>
            <CheckCircle2
              size={56}
              color="#34d399"
              style={{ margin: "0 auto 16px", display: "block" }}
            />
            <h1 style={{ fontSize: "26px", fontWeight: 800, marginBottom: "10px" }}>
              {t.successTitle}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "15.5px", marginBottom: "24px" }}>
              {t.successDesc}
            </p>
            <Link href={localizePath(lang, "/")} className="btn btn-primary">
              Smart Scriptolog
            </Link>
          </div>
        ) : (
          <>
            <h1 style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 800, marginBottom: "8px" }}>
              {t.formTitle}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "14.5px", marginBottom: "24px" }}>
              {t.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "15px" }}>
              <div className="honeypot" aria-hidden="true">
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="leave-rev-name">{t.nameLabel}</label>
                <input
                  id="leave-rev-name"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder={t.namePlaceholder}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" }}>
                <div className="field-group">
                  <label htmlFor="leave-rev-company">{t.companyLabel}</label>
                  <input
                    id="leave-rev-company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.companyPlaceholder}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="leave-rev-role">{t.roleLabel}</label>
                  <input
                    id="leave-rev-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder={t.rolePlaceholder}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="leave-rev-service">{t.serviceLabel}</label>
                <input
                  id="leave-rev-service"
                  value={serviceTag}
                  onChange={(e) => setServiceTag(e.target.value)}
                  placeholder="Smart-скрипти / AI Чат-бот / Навчання"
                />
              </div>

              <div className="field-group">
                <label>{t.ratingLabel}</label>
                <div style={{ display: "flex", gap: "6px" }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`${star} stars`}
                      style={{ padding: "4px" }}
                    >
                      <Star
                        size={28}
                        fill={star <= rating ? "#facc15" : "none"}
                        stroke={star <= rating ? "#facc15" : "#64748b"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="leave-rev-text">{t.textLabel}</label>
                <textarea
                  id="leave-rev-text"
                  required
                  minLength={10}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={t.textPlaceholder}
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
                    padding: "11px 14px",
                    borderRadius: "10px",
                    background: "rgba(248, 113, 113, 0.14)",
                    border: "1px solid rgba(248, 113, 113, 0.35)",
                    color: "#fca5a5",
                    fontSize: "13.5px",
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
                style={{ width: "100%", padding: "14px" }}
              >
                {isSubmitting ? t.submitting : t.submitBtn}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
