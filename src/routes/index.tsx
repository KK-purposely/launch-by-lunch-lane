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
      { property: "twitter:card", content: "summary_large_image" },
      { property: "twitter:url", content: "https://launchbylunch.co/" },
      { property: "twitter:title", content: "Claude AI Training & Consulting in Boston | Launch by Lunch" },
      { property: "twitter:description", content: "We train your team and build AI workflows with Claude. Company brains, Claude training and AI automation for small businesses in MA, RI, CT and NH." },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(indexJsonLd) },
    ],
  }),
  component: Index,
});
