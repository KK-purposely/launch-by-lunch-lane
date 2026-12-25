import { createFileRoute } from "@tanstack/react-router";
import OpsMarketingCoordinator from "@/pages/OpsMarketingCoordinator";

export const Route = createFileRoute("/join-the-team/operations-marketing-coordinator")({
  head: () => ({
    meta: [
      { title: "Operations & Marketing Coordinator (Part-Time) | Launch by Lunch" },
      { name: "description", content: "Part-time operations and marketing role at Launch by Lunch, a Greater Boston AI training and consulting team." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: OpsMarketingCoordinator,
});
