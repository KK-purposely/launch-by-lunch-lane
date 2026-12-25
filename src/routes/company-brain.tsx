import { createFileRoute } from "@tanstack/react-router";
import CompanyBrain from "@/pages/CompanyBrain";

export const Route = createFileRoute("/company-brain")({
  head: () => ({
    meta: [
      { title: "Company Brain | Launch by Lunch" },
      { name: "description", content: "Give your whole team a shared AI brain that knows your business. We build a company brain that knows your people, your voice, your tools, and how you actually work." },
      { property: "og:title", content: "Company Brain | Launch by Lunch" },
      { property: "og:description", content: "A shared AI brain that knows your business, so your whole team operates from the same context." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/company-brain" }],
  }),
  component: CompanyBrain,
});
