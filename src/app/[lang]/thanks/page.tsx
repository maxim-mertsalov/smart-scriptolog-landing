import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { isValidLocale, localizePath } from "@/config/i18n";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) return {};
  const d = getDictionary(lang);

  return buildPageMetadata({
    lang,
    relativePath: "/thanks",
    title: d.metadata.pages.thanks.title,
    description: d.metadata.pages.thanks.description,
    noIndex: true, // Never index post-submit thank-you pages!
  });
}

export default async function ThanksPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) notFound();
  const d = getDictionary(lang);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 620, textAlign: "center" }}>
        <div className="card-surface" style={{ padding: "48px 32px" }}>
          <CheckCircle2
            size={60}
            color="#34d399"
            style={{ margin: "0 auto 18px", display: "block" }}
          />
          <h1 style={{ fontSize: "clamp(26px, 3vw, 34px)", fontWeight: 800, marginBottom: "12px" }}>
            {d.thanks.thanksH}
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "16px", marginBottom: "28px" }}>
            {d.thanks.thanksP}
          </p>
          <Link href={localizePath(lang, "/")} className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>{d.thanks.back}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
