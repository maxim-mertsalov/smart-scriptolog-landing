import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { INTL_LOCALE_MAP, localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { BlogPostSummary } from "@/types/cms";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./blog.module.scss";

interface BlogPreviewSectionProps {
  lang: Locale;
  t: Dictionary["blog"];
  posts: BlogPostSummary[];
}

export function BlogPreviewSection({ lang, t, posts }: BlogPreviewSectionProps) {
  const formatter = new Intl.DateTimeFormat(INTL_LOCALE_MAP[lang], {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <section className="section" id="blog">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2>{t.h1}</h2>
            <p>{t.desc}</p>
          </div>
        </Reveal>

        <div className={s.blogGrid}>
          {posts.map((post, idx) => {
            const postHref = localizePath(lang, `/blog/${post.slug}`);
            return (
              <Reveal key={post.id} delay={idx * 0.06}>
                <article className={`card-surface ${s.postCard}`}>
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
                        {post.readingTimeMinutes} {t.minRead}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: "34px" }}>
          <Link href={localizePath(lang, "/blog")} className="btn btn-primary">
            {t.btn}
          </Link>
        </div>
      </div>
    </section>
  );
}
