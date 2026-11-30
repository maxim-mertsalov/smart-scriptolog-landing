import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/config/i18n";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { ConsultationForm } from "@/components/sections/ConsultationForm";

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) return {};
  const d = getDictionary(lang);

  return buildPageMetadata({
    lang,
    relativePath: "/consultation",
    title: d.metadata.pages.consultation.title,
    description: d.metadata.pages.consultation.description,
  });
}

export default async function ConsultationPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) notFound();
  const d = getDictionary(lang);

  return (
    <section className="section">
      <div className="container">
        <ConsultationForm lang={lang} t={d.consultation} />
      </div>
    </section>
  );
}
