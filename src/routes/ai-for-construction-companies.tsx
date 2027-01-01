import { createFileRoute } from "@tanstack/react-router";
import ConstructionCompanies from "@/pages/ConstructionCompanies";
import { constructionJsonLd } from "@/lib/structured-data";
import { constructionFaqJsonLd } from "@/lib/construction-faq";

const title = "AI Consulting & Training for Construction | Launch by Lunch";
const description = "Boston-based AI consulting and hands-on training for construction companies in MA, RI, CT and NH. Daily reports, RFIs, bids and job costs, in your tools.";

export const Route = createFileRoute("/ai-for-construction-companies")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://launchbylunch.co/ai-for-construction-companies" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/ai-for-construction-companies" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(constructionJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(constructionFaqJsonLd) },
    ],
  }),
  component: ConstructionCompanies,
});
