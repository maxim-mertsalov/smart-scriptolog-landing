import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { getBlogPosts, getSiteSettings } from "@/services";

export const revalidate = 3600;

/**
 * Standard `/llms.txt` endpoint providing a clean, structured Markdown overview
 * of Smart Scriptolog for AI agents, LLM crawlers, and search assistants.
 */
export async function GET() {
  const [settings, ukPosts, enPosts] = await Promise.all([
    getSiteSettings(),
    getBlogPosts({ lang: "uk", page: 1, pageSize: 20 }),
    getBlogPosts({ lang: "en", page: 1, pageSize: 20 }),
  ]);

  const plansLines = settings.pricingPlans
    .map(
      (p) =>
        `- **${p.name}**: ${p.price}${p.currency} (regular ${p.oldPrice}${p.currency}) — ${p.description.en || p.description.uk || ""}`
    )
    .join("\n");

  const enBlogLines = enPosts.items
    .map((p) => `- [${p.title}](${siteConfig.url}/en/blog/${p.slug}) — ${p.excerpt}`)
    .join("\n");

  const ukBlogLines = ukPosts.items
    .map((p) => `- [${p.title}](${siteConfig.url}/blog/${p.slug})`)
    .join("\n");

  const md = `# ${siteConfig.name}

> Turnkey B2B & B2C sales systematization led by ${siteConfig.founder}: custom Smart Sales Scripts, AI Chatbots & Agents, AI Call Transcription & Speech Analytics, Corporate LMS & Onboarding Systems, and Sales Team Training.

- **Website:** ${siteConfig.url}
- **Languages:** Ukrainian (${siteConfig.url}/), Russian (${siteConfig.url}/ru), English (${siteConfig.url}/en)
- **Founder:** ${siteConfig.founder} (CEO & Lead Scriptologist, 10+ years in sales)
- **Contact Email:** ${settings.email}
- **Phone / Messengers:** ${settings.phoneDisplay} (Telegram: ${siteConfig.contacts.telegramUrl})

## Core Services & Pricing

### 1. Sales Script Tariff Packages
${plansLines}

### 2. AI Chatbots & AI Agents
- **Standard:** from ${settings.servicePrices.aiChatbotStandard} (Telegram, Viber, Instagram, Facebook neural chatbot)
- **PROFI:** from ${settings.servicePrices.aiChatbotProfi} (Custom sales funnel, knowledge base, omnichannel + CRM integration)

### 3. AI Transcription & AI Speech Analytics
- Smart AI scripts, automated call QA against custom checklists, AI sales trainer, molecular KPI analysis across calls/chats/Zoom/Meet.
- Typical business impact: +25% customer satisfaction, +20% sales conversion, +15% average check, +30% sales revenue.

### 4. Onboarding System & Corporate Knowledge Base (LMS)
- 2X faster employee ramp-up, BPMN business processes, SOPs, CRM playbooks, internal support chatbots.

### 5. Sales Performance Training
- 1-on-1 Consultation + Audit: ${settings.servicePrices.trainingConsultationHour} / hour
- Group Workshops: 4h Online (${settings.servicePrices.trainingOnline4h}), 4h Offline (${settings.servicePrices.trainingOffline4h}), 8h Online (${settings.servicePrices.trainingOnline8h}), 8h Offline (${settings.servicePrices.trainingOffline8h})

## Key Pages
- [Home (UK)](${siteConfig.url}/)
- [Home (RU)](${siteConfig.url}/ru)
- [Home (EN)](${siteConfig.url}/en)
- [Free Consultation Brief](${siteConfig.url}/consultation)
- [Client Reviews](${siteConfig.url}/reviews)
- [Blog (UK)](${siteConfig.url}/blog)
- [Blog (EN)](${siteConfig.url}/en/blog)
- [Sitemap](${siteConfig.url}/sitemap.xml)

## Published Articles (English)
${enBlogLines}

## Published Articles (Ukrainian)
${ukBlogLines}
`;

  return new NextResponse(md, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
