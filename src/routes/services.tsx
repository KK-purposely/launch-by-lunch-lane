import { createFileRoute } from "@tanstack/react-router";
import { siteFaqJsonLd } from "@/lib/structured-data";
import Pricing from "@/pages/Pricing";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Launch by Lunch" },
      { name: "description", content: "Practical AI services for small businesses. Discovery calls, hands-on workshops, custom-built AI Chief of Staff, readiness assessments, private team trainings, strategic implementations, and monthly advisory." },
      { property: "og:title", content: "Services | Launch by Lunch" },
      { property: "og:description", content: "Priced-plainly AI services for small businesses. From a free discovery call to fully built systems." },
      { property: "og:url", content: "https://launchbylunch.co/services" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/services" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(siteFaqJsonLd) }],
  }),
  component: Pricing,
});
