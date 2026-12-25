import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Launch by Lunch | Our Story & Mission" },
      { name: "description", content: "Meet the team behind Launch by Lunch. Our mission is to make AI practical and people-first for the small and mid-sized businesses we serve." },
      { property: "og:title", content: "About Launch by Lunch | Our Story & Mission" },
      { property: "og:description", content: "The story behind Launch by Lunch and our mission to bring approachable AI to growing teams." },
      { property: "og:url", content: "https://launchbylunch.co/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/about" }],
  }),
  component: About,
});
