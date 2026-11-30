"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, PlusCircle, CheckCircle2, AlertCircle, ZoomIn } from "lucide-react";
import { localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { HybridReview, ReviewImageItem } from "@/types/cms";
import { useFeatureFlags, useReviewSubmit } from "@/hooks";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./reviews.module.scss";

interface ReviewsSectionProps {
  lang: Locale;
  t: Dictionary["reviews"];
  reviews: HybridReview[];
  isFullPage?: boolean;
}

export function ReviewsSection({
  lang,
  t,
  reviews,
  isFullPage = false,
}: ReviewsSectionProps) {
  const { flags } = useFeatureFlags();
  const [filter, setFilter] = useState<"all" | "text" | "gallery">("all");
  const [lightboxImage, setLightboxImage] = useState<ReviewImageItem | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const { isSubmitting, isSuccess, isError, errorMessage, submit, reset } = useReviewSubmit();
  const [authorName, setAuthorName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [serviceTag, setServiceTag] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");

  const visibleReviews = reviews.filter((rev) => {
    if (!rev.isVisible) return false;
    if (!isFullPage || filter === "all") return true;
    if (filter === "text") return rev.format === "text" || rev.format === "hybrid";
    if (filter === "gallery") return rev.images.length > 0;
    return true;
  });

  function closeForm() {
    setFormOpen(false);
    setTimeout(() => {
      reset();
      setAuthorName("");
      setCompany("");
      setRole("");
      setServiceTag("");
      setRating(5);
      setText("");
      setWebsite("");
    }, 200);
  }

  async function handleReviewSubmit(e: React.FormEvent) {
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
    <section className="section" id="reviews">
      <div className="container">
        <Reveal>
          <div className="section-header">
            {isFullPage ? <h1>{t.h1}</h1> : <h2>{t.h1}</h2>}
            <p>{t.subtitle}</p>
          </div>
        </Reveal>

        {isFullPage && (
          <div className={s.controlsRow}>
            <div className={s.filterTabs} role="tablist">
              {(
                [
                  { id: "all", label: t.filterAll },
                  { id: "text", label: t.filterText },
                  { id: "gallery", label: t.filterGallery },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`${s.filterTab} ${filter === tab.id ? s.active : ""}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {flags.enablePublicReviewForm && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setFormOpen(true)}
              >
                <PlusCircle size={17} />
                <span>{t.leaveReviewBtn}</span>
              </button>
            )}
          </div>
        )}

        <div className={s.reviewsGrid}>
          {visibleReviews.map((review, idx) => {
            const localizedText =
              review.text?.[lang] || review.text?.uk || review.text?.ru || review.text?.en;
            const localizedResult =
              review.resultBadge?.[lang] || review.resultBadge?.uk;
            const visibleImages = review.images.filter((img) => !img.isHidden);

            return (
              <Reveal key={review.id} delay={idx * 0.05}>
                <article className={`card-surface ${s.reviewCard}`}>
                  <div className={s.cardHeader}>
                    <div>
                      <div className={s.authorName}>{review.authorName}</div>
                      {(review.role || review.company) && (
                        <div className={s.authorMeta}>
                          {[review.role, review.company].filter(Boolean).join(" · ")}
                        </div>
                      )}
                    </div>
                    {typeof review.rating === "number" && (
                      <div
                        className={s.stars}
                        role="img"
                        aria-label={`${review.rating} / 5`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            size={15}
                            aria-hidden="true"
                            fill={starIdx < review.rating! ? "#facc15" : "none"}
                            stroke={starIdx < review.rating! ? "#facc15" : "#475569"}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {(review.serviceTag || localizedResult) && (
                    <div className={s.badgesRow}>
                      {review.serviceTag && (
                        <span className={s.serviceTag}>{review.serviceTag}</span>
                      )}
                      {localizedResult && (
                        <span className={s.resultBadge}>{localizedResult}</span>
                      )}
                    </div>
                  )}

                  {localizedText && <p className={s.reviewText}>{localizedText}</p>}

                  {visibleImages.length > 0 && (
                    <div className={s.galleryGrid}>
                      {visibleImages.map((img) => {
                        const caption =
                          img.caption?.[lang] || img.caption?.uk || img.alt;
                        return (
                          <button
                            key={img.id}
                            type="button"
                            className={s.thumbBtn}
                            onClick={() => setLightboxImage(img)}
                            aria-label={`${caption} — zoom`}
                          >
                            <Image
                              src={img.url}
                              alt={caption}
                              width={320}
                              height={420}
                              sizes="(max-width: 660px) 90vw, 240px"
                            />
                            <div className={s.thumbCaption}>
                              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                                <ZoomIn size={12} />
                                {caption}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        {!isFullPage && (
          <div className={s.actionsCenter}>
            <Link href={localizePath(lang, "/reviews")} className="btn btn-primary">
              {t.btn}
            </Link>
            {flags.enablePublicReviewForm && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setFormOpen(true)}
              >
                <PlusCircle size={17} />
                <span>{t.leaveReviewBtn}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Image Lightbox Modal */}
      <Modal
        open={Boolean(lightboxImage)}
        onClose={() => setLightboxImage(null)}
        title={lightboxImage?.alt || "Review screenshot"}
        maxWidth={760}
      >
        {lightboxImage && (
          <div>
            <p style={{ fontWeight: 600, fontSize: "15px", paddingRight: "32px" }}>
              {lightboxImage.caption?.[lang] || lightboxImage.caption?.uk || lightboxImage.alt}
            </p>
            <Image
              src={lightboxImage.url}
              alt={lightboxImage.alt}
              width={900}
              height={1100}
              className={s.lightboxImg}
            />
          </div>
        )}
      </Modal>

      {/* Public Review Submission Modal */}
      <Modal
        open={formOpen}
        onClose={closeForm}
        title={t.formTitle}
        maxWidth={560}
      >
        {isSuccess ? (
          <div style={{ textAlign: "center", padding: "16px 8px" }}>
            <CheckCircle2
              size={48}
              color="#34d399"
              style={{ margin: "0 auto 14px", display: "block" }}
            />
            <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>
              {t.successTitle}
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "14.5px", marginBottom: "20px" }}>
              {t.successDesc}
            </p>
            <button type="button" className="btn btn-primary" onClick={closeForm}>
              OK
            </button>
          </div>
        ) : (
          <div>
            <h3 style={{ fontSize: "21px", fontWeight: 700, marginBottom: "6px", paddingRight: "30px" }}>
              {t.formTitle}
            </h3>
            <p style={{ fontSize: "13.5px", color: "var(--text-secondary)", marginBottom: "18px" }}>
              {t.formSubtitle}
            </p>

            <form onSubmit={handleReviewSubmit} style={{ display: "grid", gap: "13px" }}>
              <div className="honeypot" aria-hidden="true">
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="rev-name">{t.nameLabel}</label>
                <input
                  id="rev-name"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder={t.namePlaceholder}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div className="field-group">
                  <label htmlFor="rev-company">{t.companyLabel}</label>
                  <input
                    id="rev-company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.companyPlaceholder}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="rev-role">{t.roleLabel}</label>
                  <input
                    id="rev-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder={t.rolePlaceholder}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="rev-service">{t.serviceLabel}</label>
                <input
                  id="rev-service"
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
                        size={26}
                        fill={star <= rating ? "#facc15" : "none"}
                        stroke={star <= rating ? "#facc15" : "#64748b"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="rev-text">{t.textLabel}</label>
                <textarea
                  id="rev-text"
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
                    padding: "10px 12px",
                    borderRadius: "10px",
                    background: "rgba(248, 113, 113, 0.14)",
                    color: "#fca5a5",
                    fontSize: "13px",
                  }}
                >
                  <AlertCircle size={16} aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ width: "100%" }}
              >
                {isSubmitting ? t.submitting : t.submitBtn}
              </button>
            </form>
          </div>
        )}
      </Modal>
    </section>
  );
}
