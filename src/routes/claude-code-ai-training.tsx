import { createFileRoute } from "@tanstack/react-router";
import ClaudeCode from "@/pages/ClaudeCode";

export const Route = createFileRoute("/claude-code-ai-training")({
  head: () => ({
    meta: [
      { title: "AI Team Training with Claude in Boston | Launch by Lunch" },
      { name: "description", content: "Private, hands-on AI training with Claude for your team, starting at $5,000. Five courses, in person across MA, RI, CT and NH or online." },
      { property: "og:title", content: "AI Team Training with Claude in Boston | Launch by Lunch" },
      { property: "og:description", content: "Private, hands-on AI training with Claude for your team, starting at $5,000. Five courses, in person across MA, RI, CT and NH or online." },
      { property: "og:url", content: "https://launchbylunch.co/claude-code-ai-training" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/claude-code-ai-training" }],
  }),
  component: ClaudeCode,
});
