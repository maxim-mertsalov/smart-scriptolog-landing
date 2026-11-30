import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import { GoogleAnalytics } from "@next/third-parties/google";
import { i18n, isValidLocale, type Locale } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getFeatureFlags } from "@/services/featureFlags.service";
import { FeatureFlagsProvider } from "@/hooks/useFeatureFlags";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { InteractiveBackground } from "@/components/background/InteractiveBackground";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingTelegram } from "@/components/experiments/FloatingTelegram";
import { DevDemoPanel } from "@/components/ui/DevDemoPanel";
import { ThemeShell } from "@/components/ui/ThemeShell";
import "@/styles/globals.scss";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-montserrat",
});

export const viewport: Viewport = {
  themeColor: "#030C24",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  const safeLang: Locale = isValidLocale(lang) ? lang : i18n.defaultLocale;
  const d = getDictionary(safeLang);

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.founder, url: siteConfig.url }],
    creator: siteConfig.founder,
    publisher: siteConfig.name,
    keywords: d.metadata.keywords,
    manifest: "/manifest.json",
    icons: {
      icon: "/icon.png",
      apple: "/images/icons/icon-192x192.png",
    },
    robots: siteConfig.allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const d = getDictionary(lang);
  const featureFlags = await getFeatureFlags();

  return (
    <html lang={lang} className={montserrat.variable}>
      <body>
        <FeatureFlagsProvider
          initialFlags={featureFlags}
          allowLocalOverrides={siteConfig.enableDevPanel}
        >
          <MotionProvider>
            <ThemeShell>
              <a href="#main-content" className="skip-link">
                {lang === "en"
                  ? "Skip to main content"
                  : lang === "ru"
                    ? "Перейти к основному контенту"
                    : "Перейти до основного контенту"}
              </a>
              <InteractiveBackground />
              <Header lang={lang} t={d.header} />
              <main id="main-content" tabIndex={-1}>
                {children}
              </main>
              <Footer lang={lang} t={d.footer} />
              <FloatingTelegram label={d.floatingTelegram.label} />
              <DevDemoPanel enabled={siteConfig.enableDevPanel} />
            </ThemeShell>
          </MotionProvider>
        </FeatureFlagsProvider>
        {siteConfig.gaId && <GoogleAnalytics gaId={siteConfig.gaId} />}
      </body>
    </html>
  );
}
