import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/config/i18n";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { getLegalDocument } from "@/services";
import { PortableTextRenderer } from "@/components/blog/PortableTextRenderer";

export const revalidate = 3600;

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) return {};
  const d = getDictionary(lang);

  return buildPageMetadata({
    lang,
    relativePath: "/privacy",
    title: d.metadata.pages.privacy.title,
    description: d.metadata.pages.privacy.description,
  });
}

export default async function PrivacyPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) notFound();

  const doc = await getLegalDocument("privacy", lang);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 860 }}>
        <div className="card-surface" style={{ padding: "36px" }}>
          <h1 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, marginBottom: "12px" }}>
            {doc.title}
          </h1>
          {doc.subtitle && (
            <p style={{ color: "var(--text-secondary)", fontSize: "15.5px", marginBottom: "28px" }}>
              {doc.subtitle}
            </p>
          )}

          {doc.content && doc.content.length > 0 ? (
            <PortableTextRenderer value={doc.content} />
          ) : (
            <div style={{ display: "grid", gap: "24px" }}>
              {doc.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "10px", color: "#5eead4" }}>
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} style={{ color: "var(--text-secondary)", marginBottom: "10px" }}>
                      {p}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul style={{ paddingLeft: "20px", color: "var(--text-secondary)", display: "grid", gap: "6px" }}>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
