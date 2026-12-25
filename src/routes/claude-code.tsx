import { createFileRoute } from "@tanstack/react-router";
import ClaudeCode from "@/pages/ClaudeCode";

export const Route = createFileRoute("/claude-code")({
  head: () => ({
    meta: [
      { title: "Claude Training and Workshops in Boston | Launch by Lunch" },
      { name: "description", content: "Hands-on Claude training in downtown Boston for small-business owners and teams. Claude 101, Claude 201, private team workshops and done-for-you builds." },
      { property: "og:title", content: "Claude Training and Workshops in Boston | Launch by Lunch" },
      { property: "og:description", content: "Hands-on Claude training in downtown Boston for small-business owners and teams. Claude 101, Claude 201, private team workshops and done-for-you builds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClaudeCode,
});
