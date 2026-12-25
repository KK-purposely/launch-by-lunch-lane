import { createFileRoute } from "@tanstack/react-router";
import Industries from "@/pages/Industries";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | Launch by Lunch" },
      { name: "description", content: "AI automation for small businesses across retail, hospitality, healthcare, agencies, contractors, education, and more. Built by small business owners, for small business owners." },
      { property: "og:title", content: "Industries We Serve | Launch by Lunch" },
      { property: "og:description", content: "AI automation tailored to how your industry actually works." },
      { property: "og:url", content: "https://launchbylunch.co/industries" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/industries" }],
  }),
  component: Industries,
});
