import { createFileRoute } from "@tanstack/react-router";
import AIPowerHour from "@/pages/AIPowerHour";

export const Route = createFileRoute("/ai-power-hour")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "AI Tools Power Hour - Launch by Lunch" },
      { name: "description", content: "Join Karen Kelly, CEO of Launch by Lunch, for an interactive session exploring AI-powered tools including Crystal Knows, Zapier Agents, and Lovable." },
    ],
  }),
  component: AIPowerHour,
});
