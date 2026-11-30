import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";
import { INTL_LOCALE_MAP, isValidLocale, localizePath, type Locale } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import {
  getBlogPostBySlug,
  getRelatedBlogPosts,
  getSiteSettings,
  resolveLegacyBlogId,
} from "@/services";
import { PortableTextRenderer } from "@/components/blog/PortableTextRenderer";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SloganAndContactsSection } from "@/components/sections/SloganAndContactsSection";
import s from "@/components/blog/blog.module.scss";

export const revalidate = 300;

export async function generateMetadata(props: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isValidLocale(lang)) return {};

  const post = await getBlogPostBySlug(lang, slug);
  if (!post) {
    return {
      title: "Not Found — Smart Scriptolog",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    lang,
    relativePath: `/blog/${post.slug}`,
    title: post.metaTitle || `${post.title} — Smart Scriptolog`,
    description: post.metaDescription || post.excerpt,
    ogImage: post.coverImage,
    ogType: "article",
    availableLocales: post.availableLocales,
  });
}

export default async function BlogArticlePage(props: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await props.params;
  if (!isValidLocale(lang)) notFound();
  const locale: Locale = lang;

  const post = await getBlogPostBySlug(locale, slug);
  if (!post) {
    // Support automatic 301 redirects from old MongoDB ObjectId URLs
    const migratedSlug = await resolveLegacyBlogId(locale, slug);
    if (migratedSlug) {
      permanentRedirect(localizePath(locale, `/blog/${migratedSlug}`));
    }
    notFound();
  }

  const d = getDictionary(locale);
  const [related, settings] = await Promise.all([
    getRelatedBlogPosts(locale, post.slug, post.category, 3),
    getSiteSettings(),
  ]);

  const formatter = new Intl.DateTimeFormat(INTL_LOCALE_MAP[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const articleUrl = `${siteConfig.url}${localizePath(locale, `/blog/${post.slug}`)}`;
  const blogUrl = `${siteConfig.url}${localizePath(locale, "/blog")}`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    image: post.coverImage.startsWith("http")
      ? post.coverImage
      : `${siteConfig.url}${post.coverImage}`,
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: locale,
    author: {
      "@type": "Person",
      name: siteConfig.founder,
      url: `${siteConfig.url}/#video`,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/icon.png`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: siteConfig.name,
        item: `${siteConfig.url}${localizePath(locale, "/")}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: d.blog.h1,
        item: blogUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
      <section className="section">
        <div className="container">
          <Link
            href={localizePath(locale, "/blog")}
            className="btn btn-ghost"
            style={{ marginBottom: "18px", paddingLeft: 0 }}
          >
            <ArrowLeft size={16} />
            <span>{d.blog.back}</span>
          </Link>

          <div className={s.articleLayout}>
            <article className={s.articleMain}>
              <Eyebrow>{post.category}</Eyebrow>
              <h1>{post.title}</h1>

              <div className={s.postMeta} style={{ marginTop: 0, paddingTop: 0 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Calendar size={14} />
                  {d.blog.datetext}: {formatter.format(new Date(post.updatedAt))}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Clock size={14} />
                  {post.readingTimeMinutes} {d.blog.minRead}
                </span>
              </div>

              <div className={s.articleHeroImg}>
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  width={960}
                  height={540}
                  priority
                  sizes="(max-width: 980px) 100vw, 70vw"
                />
              </div>

              <PortableTextRenderer value={post.body} />

              {/* Context Conversion CTA inside every article */}
              <div className={s.inlineCta}>
                <div>
                  <h3>{d.blog.ctaTitle}</h3>
                  <p>{d.blog.ctaDesc}</p>
                </div>
                <Link
                  href={localizePath(locale, "/consultation")}
                  className="btn btn-primary"
                >
                  <span>{d.blog.ctaBtn}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Author E-E-A-T Card */}
              <div className={s.authorCard}>
                <Image
                  src="/RomanSlepintsev.webp"
                  alt={d.portfolio.name}
                  width={72}
                  height={72}
                />
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#5eead4", textTransform: "uppercase" }}>
                    {d.blog.authorTitle}
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: 700, margin: "2px 0 4px" }}>
                    {d.portfolio.name}
                  </div>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                    {d.portfolio.desk}
                  </p>
                </div>
              </div>
            </article>

            {/* Sticky Table of Contents */}
            {post.headings.length > 0 && (
              <aside className={s.tocCard} aria-label={d.blog.tocTitle}>
                <h3>{d.blog.tocTitle}</h3>
                <ul>
                  {post.headings.map((h) => (
                    <li
                      key={h.id}
                      style={{ paddingLeft: h.level === 3 ? "12px" : 0 }}
                    >
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>

          {/* Related Articles for internal linking */}
          {related.length > 0 && (
            <div style={{ marginTop: "64px" }}>
              <h2 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "24px" }}>
                {d.blog.relatedTitle}
              </h2>
              <div className={s.blogGrid}>
                {related.map((item) => {
                  const href = localizePath(locale, `/blog/${item.slug}`);
                  return (
                    <article key={item.id} className={`card-surface ${s.postCard}`}>
                      <Link href={href} className={s.postThumb}>
                        <Image
                          src={item.coverImage}
                          alt={item.coverAlt}
                          width={420}
                          height={240}
                        />
                        <span className={s.categoryBadge}>{item.category}</span>
                      </Link>
                      <div className={s.postBody}>
                        <h3>
                          <Link href={href}>{item.title}</Link>
                        </h3>
                        <p>{item.excerpt}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <SloganAndContactsSection
        lang={locale}
        slogan={d.slogan}
        contacts={d.contacts}
        phoneDisplay={settings.phoneDisplay}
        phoneHref={settings.phoneHref}
        email={settings.email}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
