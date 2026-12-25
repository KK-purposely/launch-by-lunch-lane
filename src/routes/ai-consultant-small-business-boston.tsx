import { createFileRoute } from "@tanstack/react-router";
import AIConsultantBoston from "@/pages/AIConsultantBoston";
import { aiConsultantBostonJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/ai-consultant-small-business-boston")({
  head: () => ({
    meta: [
      { title: "AI Consultant for Small Business in Boston | Launch by Lunch" },
      { name: "description", content: "We audit how your small business works, then build one AI strategy for the whole company. Boston AI consultants and Anthropic Certified Partner." },
      { property: "og:title", content: "AI Consultant for Small Business in Boston | Launch by Lunch" },
      { property: "og:description", content: "We audit how your small business works, then build one AI strategy for the whole company. Boston AI consultants and Anthropic Certified Partner." },
      { property: "og:url", content: "https://launchbylunch.co/ai-consultant-small-business-boston" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "AI Consultant for Small Business in Boston | Launch by Lunch" },
      { name: "twitter:description", content: "We audit how your small business works, then build one AI strategy for the whole company. Boston AI consultants and Anthropic Certified Partner." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/ai-consultant-small-business-boston" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(aiConsultantBostonJsonLd) }],
  }),
  component: AIConsultantBoston,
});
