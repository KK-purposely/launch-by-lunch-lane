import { createFileRoute } from "@tanstack/react-router";
import CaseStudyEngine from "@/pages/CaseStudyEngine";

export const Route = createFileRoute("/case-studies/engine")({
  head: () => ({
    meta: [
      { title: "The Engine Case Study | Launch by Lunch" },
      { name: "description", content: "How Launch by Lunch built The Engine a shared company brain on Claude plus team-specific automations. One team went from supporting 9 Engines to 21 with no added headcount and got about 1,500 hours a year back." },
      { property: "og:title", content: "The Engine Case Study | Launch by Lunch" },
      { property: "og:description", content: "A team that scaled from 9 Engines to 21 without adding headcount, and got about 1,500 hours a year back." },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/case-studies/engine" }],
  }),
  component: CaseStudyEngine,
});
