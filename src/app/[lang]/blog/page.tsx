import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Clock, Search } from "lucide-react";
import { INTL_LOCALE_MAP, isValidLocale, localizePath, type Locale } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { getBlogPosts, getSiteSettings } from "@/services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SloganAndContactsSection } from "@/components/sections/SloganAndContactsSection";
import s from "@/components/blog/blog.module.scss";

export const revalidate = 300;

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) return {};
  const d = getDictionary(lang);

  return buildPageMetadata({
    lang,
    relativePath: "/blog",
    title: d.metadata.pages.blog.title,
    description: d.metadata.pages.blog.description,
  });
}

export default async function BlogPage(props: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ page?: string; category?: string; q?: string }>;
}) {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) notFound();
  const locale: Locale = lang;

  const sp = await props.searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const category = sp.category || "all";
  const query = sp.q || "";

  const d = getDictionary(locale);
  const [blogData, settings] = await Promise.all([
    getBlogPosts({ lang: locale, page, pageSize: 9, category, query }),
    getSiteSettings(),
  ]);

  const formatter = new Intl.DateTimeFormat(INTL_LOCALE_MAP[locale], {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const blogBase = localizePath(locale, "/blog");

  const makeFilterHref = (next: { page?: number; category?: string; q?: string }) => {
    const params = new URLSearchParams();
    const nextCat = next.category ?? category;
    const nextQ = next.q ?? query;
    const nextPage = next.page ?? 1;
    if (nextCat && nextCat !== "all") params.set("category", nextCat);
    if (nextQ) params.set("q", nextQ);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    return qs ? `${blogBase}?${qs}` : blogBase;
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: d.blog.h1,
    itemListElement: blogData.items.map((post, idx) => ({
      "@type": "ListItem",
      position: idx + 1, // Schema.org requires 1-based indexing
      name: post.title,
      url: `${siteConfig.url}${localizePath(locale, `/blog/${post.slug}`)}`,
    })),
  };

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <Eyebrow>Smart Scriptolog · Blog</Eyebrow>
            <h1>{d.blog.h1}</h1>
            <p>{d.blog.desc}</p>
          </div>

          <div className={s.toolbar}>
            <div className={s.catChips}>
              <Link
                href={makeFilterHref({ category: "all", page: 1 })}
                className={`${s.catChip} ${category === "all" ? s.active : ""}`}
              >
                {d.blog.allCategories}
              </Link>
              {blogData.categories.map((cat) => (
                <Link
                  key={cat}
                  href={makeFilterHref({ category: cat, page: 1 })}
                  className={`${s.catChip} ${category === cat ? s.active : ""}`}
                >
                  {cat}
                </Link>
              ))}
            </div>

            <form action={blogBase} method="GET" className={s.searchForm}>
              {category !== "all" && <input type="hidden" name="category" value={category} />}
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder={d.blog.searchPlaceholder}
                aria-label={d.blog.searchPlaceholder}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: "10px 14px" }}>
                <Search size={16} />
              </button>
            </form>
          </div>

          {blogData.items.length === 0 ? (
            <div
              className="card-surface"
              style={{ padding: "48px 24px", textAlign: "center", color: "var(--text-secondary)" }}
            >
              {d.blog.emptyState}
            </div>
          ) : (
            <div className={s.blogGrid}>
              {blogData.items.map((post) => {
                const postHref = localizePath(locale, `/blog/${post.slug}`);
                return (
                  <article key={post.id} className={`card-surface ${s.postCard}`}>
                    <Link href={postHref} className={s.postThumb}>
                      <Image
                        src={post.coverImage}
                        alt={post.coverAlt}
                        width={480}
                        height={270}
                        sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
                      />
                      <span className={s.categoryBadge}>{post.category}</span>
                    </Link>
                    <div className={s.postBody}>
                      <h3>
                        <Link href={postHref}>{post.title}</Link>
                      </h3>
                      <p>{post.excerpt}</p>
                      <div className={s.postMeta}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                          <Calendar size={13} />
                          {formatter.format(new Date(post.updatedAt))}
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                          <Clock size={13} />
                          {post.readingTimeMinutes} {d.blog.minRead}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {blogData.totalPages > 1 && (
            <nav className={s.pagination} aria-label="Pagination">
              {blogData.page > 1 && (
                <Link
                  href={makeFilterHref({ page: blogData.page - 1 })}
                  className="btn btn-secondary"
                >
                  {d.blog.prevPage}
                </Link>
              )}
              <span style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                {blogData.page} / {blogData.totalPages}
              </span>
              {blogData.page < blogData.totalPages && (
                <Link
                  href={makeFilterHref({ page: blogData.page + 1 })}
                  className="btn btn-secondary"
                >
                  {d.blog.nextPage}
                </Link>
              )}
            </nav>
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
    </>
  );
}
