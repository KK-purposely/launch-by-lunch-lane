import { createFileRoute } from "@tanstack/react-router";
import FreeAIAudit from "@/pages/FreeAIAudit";

export const Route = createFileRoute("/free-ai-audit")({
  head: () => ({
    meta: [
      { title: "Apply for a Free AI Audit | Launch by Lunch" },
      { name: "description", content: "Launch by Lunch is choosing up to three US companies for a free AI audit in January 2027. Apply by December 31." },
      { property: "og:title", content: "Apply for a Free AI Audit | Launch by Lunch" },
      { property: "og:description", content: "Launch by Lunch is choosing up to three US companies for a free AI audit in January 2027. Apply by December 31." },
      { property: "og:url", content: "https://launchbylunch.co/free-ai-audit" },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/free-ai-audit" }],
  }),
  component: FreeAIAudit,
});
