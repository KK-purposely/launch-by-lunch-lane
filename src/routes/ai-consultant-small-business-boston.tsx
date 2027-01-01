import { createFileRoute } from "@tanstack/react-router";
import AIConsultantBoston from "@/pages/AIConsultantBoston";
import { aiConsultantBostonJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/ai-consultant-small-business-boston")({
  head: () => ({
    meta: [
      { title: "AI Consulting for Small Business in Boston | Launch by Lunch" },
      { name: "description", content: "Boston AI consultants for small business. We audit how you work, then build one AI strategy for the whole company. Anthropic Certified Partner." },
      { property: "og:title", content: "AI Consulting for Small Business in Boston | Launch by Lunch" },
      { property: "og:description", content: "Boston AI consultants for small business. We audit how you work, then build one AI strategy for the whole company. Anthropic Certified Partner." },
      { property: "og:url", content: "https://launchbylunch.co/ai-consultant-small-business-boston" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "AI Consulting for Small Business in Boston | Launch by Lunch" },
      { name: "twitter:description", content: "Boston AI consultants for small business. We audit how you work, then build one AI strategy for the whole company. Anthropic Certified Partner." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/ai-consultant-small-business-boston" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(aiConsultantBostonJsonLd) }],
  }),
  component: AIConsultantBoston,
});
