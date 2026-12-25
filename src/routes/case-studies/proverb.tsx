import { createFileRoute } from "@tanstack/react-router";
import CaseStudyProverb from "@/pages/CaseStudyProverb";

export const Route = createFileRoute("/case-studies/proverb")({
  head: () => ({
    meta: [
      { title: "Proverb Agency Case Study (Internal Draft) | Launch by Lunch" },
      { name: "description", content: "Internal structural draft of a case study page for Proverb Agency. Not real client content." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: CaseStudyProverb,
});
