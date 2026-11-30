import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/config/i18n";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { LeaveReviewStandaloneForm } from "@/components/reviews/LeaveReviewStandaloneForm";

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) return {};
  const d = getDictionary(lang);

  return buildPageMetadata({
    lang,
    relativePath: "/reviews/leave",
    title: `${d.reviews.leaveReviewBtn} — Smart Scriptolog`,
    description: d.reviews.formSubtitle,
    noIndex: true, // Strictly non-indexed private client link!
  });
}

export default async function LeaveReviewPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) notFound();
  const d = getDictionary(lang);

  return (
    <section className="section">
      <div className="container">
        <LeaveReviewStandaloneForm lang={lang} t={d.reviews} />
      </div>
    </section>
  );
}
