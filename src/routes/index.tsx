import { createFileRoute } from "@tanstack/react-router";
import { indexJsonLd } from "@/lib/structured-data";
import Index from "@/pages/Index";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Launch by Lunch - AI Automation for Small Business Owners" },
      { name: "description", content: "Approachable innovation. Same team, new superpowers. We help small and mid-sized businesses adopt AI in a practical, people-first way." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://launchbylunch.co/" },
      { property: "og:title", content: "Launch by Lunch - AI Automation for Small Business Owners" },
      { property: "og:description", content: "Approachable innovation. AI built for your team, not around it." },
      { property: "og:image", content: "https://cdn.lovable.app/lovable-uploads/8f3eba1c-0f11-4411-9774-5671f6239bf2.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "twitter:card", content: "summary_large_image" },
      { property: "twitter:url", content: "https://launchbylunch.co/" },
      { property: "twitter:title", content: "Launch by Lunch - AI Automation for Small Business Owners" },
      { property: "twitter:description", content: "Approachable innovation. AI built for your team, not around it." },
      { property: "twitter:image", content: "https://cdn.lovable.app/lovable-uploads/8f3eba1c-0f11-4411-9774-5671f6239bf2.png" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(indexJsonLd) },
    ],
  }),
  component: Index,
});
