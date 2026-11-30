export const siteConfig = {
  name: "Smart Scriptolog",
  founder: "Roman Slepintsev",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://s-script.site").replace(/\/$/, ""),
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  allowIndex: process.env.NEXT_PUBLIC_ALLOW_INDEX === "true",
  enableDevPanel: process.env.NEXT_PUBLIC_ENABLE_DEV_PANEL === "true",
  contacts: {
    phoneDisplay: "+38 (096) 280 96 56",
    phoneHref: "tel:+380962809656",
    email: "smartscriptolog@gmail.com",
    emailHref: "mailto:smartscriptolog@gmail.com",
    telegramHandle: "@Slepintsev",
    telegramUrl: "https://t.me/Slepintsev",
  },
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/slepintsev/",
      icon: "/icons/instagram.png",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/roman-slepintsev-b153539b/",
      icon: "/icons/linkedin.png",
    },
    {
      id: "telegram",
      label: "Telegram",
      href: "https://t.me/Slepintsev",
      icon: "/icons/telegram.png",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/roman.sergeevich.3517",
      icon: "/icons/facebook.png",
    },
  ],
  defaultYoutubeId: "F3oHJeOoppI",
} as const;
