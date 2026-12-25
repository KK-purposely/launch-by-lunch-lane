import { createFileRoute } from "@tanstack/react-router";
import CompanyBrain from "@/pages/CompanyBrain";
import { companyBrainJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/company-brain")({
  head: () => ({
    meta: [
      { title: "AI Implementation for Small Business | Company Brain" },
      { name: "description", content: "We build your small business a company brain in Claude: one shared system that knows your people, your tools and how you work. Starts at $15,000." },
      { property: "og:title", content: "AI Implementation for Small Business | Company Brain" },
      { property: "og:description", content: "We build your small business a company brain in Claude: one shared system that knows your people, your tools and how you work. Starts at $15,000." },
      { property: "og:url", content: "https://launchbylunch.co/company-brain" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "AI Implementation for Small Business | Company Brain" },
      { name: "twitter:description", content: "We build your small business a company brain in Claude: one shared system that knows your people, your tools and how you work. Starts at $15,000." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/company-brain" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(companyBrainJsonLd) }],
  }),
  component: CompanyBrain,
});
