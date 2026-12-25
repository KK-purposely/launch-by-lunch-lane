import { createFileRoute } from "@tanstack/react-router";
import ClaudeCode from "@/pages/ClaudeCode";

export const Route = createFileRoute("/claude-code")({
  head: () => ({
    meta: [
      { title: "Claude Code Workshops | Launch by Lunch" },
      { name: "description", content: "Build your Claude Code Chief of Staff in one focused session. Workshops for founders, consultants, and teams ready to stop reading and start building." },
    ],
  }),
  component: ClaudeCode,
});
