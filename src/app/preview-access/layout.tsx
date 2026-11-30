import type { Metadata } from "next";
import "@fontsource-variable/montserrat";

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
    <html lang="uk">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          background: "#030C24",
          color: "#f4f7fb",
          fontFamily:
            '"Montserrat Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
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
