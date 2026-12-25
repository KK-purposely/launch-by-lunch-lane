import { createFileRoute } from "@tanstack/react-router";
import Accelerators from "@/pages/Accelerators";

export const Route = createFileRoute("/accelerators")({
  head: () => ({
    meta: [
      { title: "AI Accelerators & Cohorts | Launch by Lunch" },
      { name: "description", content: "Join a Launch by Lunch accelerator cohort and vibe code a working AI prototype in hours, not months. Built for non-technical founders and operators." },
      { property: "og:title", content: "AI Accelerators & Cohorts | Launch by Lunch" },
      { property: "og:description", content: "Ship a working AI prototype in hours with our cohort-based accelerators." },
      { property: "og:url", content: "https://launchbylunch.co/accelerators" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/accelerators" }],
  }),
  component: Accelerators,
});
