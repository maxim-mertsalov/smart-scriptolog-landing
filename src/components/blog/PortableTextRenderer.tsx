import React from "react";
import { PortableText, type PortableTextBlock, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { buildSanityImageUrl } from "@/lib/cms/sanityClient";
import s from "./blog.module.scss";

function getHeadingId(value?: PortableTextBlock): string {
  if (!value) return "";
  if (value._key) return value._key;
  const text = Array.isArray(value.children)
    ? (value.children as Array<{ text?: string }>).map((c) => c.text || "").join("")
    : "";
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => <h2 id={getHeadingId(value)}>{children}</h2>,
    h3: ({ children, value }) => <h3 id={getHeadingId(value)}>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const url = buildSanityImageUrl(value, 1000);
      const alt = typeof value?.alt === "string" ? value.alt : "";
      return (
        <figure style={{ margin: "24px 0" }}>
          <Image
            src={url}
            alt={alt}
            width={920}
            height={520}
            style={{ width: "100%", height: "auto", borderRadius: "12px" }}
          />
          {alt && (
            <figcaption style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "8px" }}>
              {alt}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export function PortableTextRenderer({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className={s.prose}>
      <PortableText value={value} components={components} />
    </div>
  );
}
