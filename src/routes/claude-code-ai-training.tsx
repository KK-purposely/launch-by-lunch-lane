import { createFileRoute } from "@tanstack/react-router";
import ClaudeCode from "@/pages/ClaudeCode";

export const Route = createFileRoute("/claude-code-ai-training")({
  head: () => ({
    meta: [
      { title: "Claude AI Training for Business in Boston | Launch by Lunch" },
      { name: "description", content: "Hands-on Claude training for your employees, starting at $5,000. Five courses for business teams, in person in MA, RI, CT and NH or online." },
      { property: "og:title", content: "Claude AI Training for Business in Boston | Launch by Lunch" },
      { property: "og:description", content: "Hands-on Claude training for your employees, starting at $5,000. Five courses for business teams, in person in MA, RI, CT and NH or online." },
      { property: "og:url", content: "https://launchbylunch.co/claude-code-ai-training" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/claude-code-ai-training" }],
  }),
  component: ClaudeCode,
});
