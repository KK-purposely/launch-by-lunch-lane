import { createFileRoute } from "@tanstack/react-router";
import KeynotesWorkshops from "@/pages/KeynotesWorkshops";

export const Route = createFileRoute("/keynotes-workshops")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "Keynotes & Workshops | Launch by Lunch" },
      { name: "description", content: "Keynotes and workshops on AI adoption, leadership, storytelling, and resilience. Bring raw honesty, strategic clarity, and contagious energy to your stage." },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/keynotes-workshops" }],
  }),
  component: KeynotesWorkshops,
});
