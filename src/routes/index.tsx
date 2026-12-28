import { createFileRoute } from "@tanstack/react-router";
import { indexJsonLd } from "@/lib/structured-data";
import Index from "@/pages/Index";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Claude AI Training & Consulting in Boston | Launch by Lunch" },
      { name: "description", content: "We train your team and build AI workflows with Claude. Company brains, Claude training and AI automation for small businesses in MA, RI, CT and NH." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://launchbylunch.co/" },
      { property: "og:title", content: "Claude AI Training & Consulting in Boston | Launch by Lunch" },
      { property: "og:description", content: "We train your team and build AI workflows with Claude. Company brains, Claude training and AI automation for small businesses in MA, RI, CT and NH." },
      { property: "og:image", content: "https://cdn.lovable.app/lovable-uploads/8f3eba1c-0f11-4411-9774-5671f6239bf2.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "twitter:card", content: "summary_large_image" },
      { property: "twitter:url", content: "https://launchbylunch.co/" },
      { property: "twitter:title", content: "Claude AI Training & Consulting in Boston | Launch by Lunch" },
      { property: "twitter:description", content: "We train your team and build AI workflows with Claude. Company brains, Claude training and AI automation for small businesses in MA, RI, CT and NH." },
      { property: "twitter:image", content: "https://cdn.lovable.app/lovable-uploads/8f3eba1c-0f11-4411-9774-5671f6239bf2.png" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(indexJsonLd) },
    ],
  }),
  component: Index,
});
