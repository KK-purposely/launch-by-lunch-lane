import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/pages/Dashboard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Business Dashboard | Launch by Lunch" },
      { name: "description", content: "One screen for your whole business. Revenue, pipeline, customers, and feedback pulled together in a dashboard built in your brand." },
      { property: "og:title", content: "Business Dashboard | Launch by Lunch" },
      { property: "og:description", content: "Understand anything about your company at any time. A single dashboard built in your brand." },
      { property: "og:url", content: "https://launchbylunch.co/dashboard" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/dashboard" }],
  }),
  component: Dashboard,
});
