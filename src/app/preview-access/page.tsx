"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function PreviewAccessForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const nextPath = searchParams.get("next") || "/";
  // Prevent open redirects on nextPath
  const safeNext = nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/preview-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Невірний код доступу");
        return;
      }
      router.replace(safeNext);
      router.refresh();
    } catch {
      setError("Помилка з'єднання. Спробуйте ще раз.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 420,
        padding: "32px",
        borderRadius: "16px",
        background: "rgba(10, 22, 54, 0.92)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.45)",
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "4px 10px",
          borderRadius: "999px",
          background: "rgba(35, 128, 72, 0.2)",
          color: "#4ade80",
          fontSize: "12px",
          fontWeight: 600,
          marginBottom: "14px",
        }}
      >
        Smart Scriptolog · Private Preview
      </div>
      <h1 style={{ margin: "0 0 8px", fontSize: "22px", fontWeight: 700 }}>
        Закритий доступ до демо-версії
      </h1>
      <p style={{ margin: "0 0 20px", fontSize: "14px", color: "#9fb0cf", lineHeight: 1.55 }}>
        Введіть код доступу для перегляду тестової гілки або відкрийте персональне посилання з
        Telegram.
      </p>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "12px" }}>
        <input
          type="password"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          placeholder="Код доступу..."
          required
          autoFocus
          style={{
            width: "100%",
            padding: "12px 14px",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.16)",
            background: "rgba(3, 12, 36, 0.9)",
            color: "#fff",
            fontSize: "15px",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
        {error && (
          <div style={{ color: "#f87171", fontSize: "13px", fontWeight: 500 }}>{error}</div>
        )}
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            border: "none",
            background: "#238048",
            color: "#fff",
            fontSize: "15px",
            fontWeight: 600,
            cursor: loading ? "wait" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Перевірка..." : "Увійти"}
        </button>
      </form>
    </div>
  );
}

export default function PreviewAccessPage() {
  return (
    <Suspense fallback={null}>
      <PreviewAccessForm />
    </Suspense>
  );
}
