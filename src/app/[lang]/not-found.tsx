import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 560, textAlign: "center" }}>
        <div className="card-surface" style={{ padding: "48px 32px" }}>
          <div style={{ fontSize: "54px", fontWeight: 800, color: "#4ade80", lineHeight: 1 }}>
            404
          </div>
          <h1 style={{ fontSize: "26px", fontWeight: 700, margin: "12px 0 10px" }}>
            Сторінку не знайдено
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "24px" }}>
            Можливо, посилання застаріло або сторінка була перенесена.
          </p>
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>На головну</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
