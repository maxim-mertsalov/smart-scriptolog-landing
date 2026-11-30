import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Доступ до preview-версії — Smart Scriptolog",
  robots: { index: false, follow: false },
};

export default function PreviewAccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className={montserrat.className}>
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          background: "#030C24",
          color: "#f4f7fb",
          display: "grid",
          placeItems: "center",
          padding: "24px",
        }}
      >
        {children}
      </body>
    </html>
  );
}
