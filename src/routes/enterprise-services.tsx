import { createFileRoute } from "@tanstack/react-router";
import EnterpriseServices from "@/pages/EnterpriseServices";

export const Route = createFileRoute("/enterprise-services")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "Enterprise AI Services for SMBs | Launch by Lunch" },
      { name: "description", content: "AI adoption that actually fits your business. We help small and medium-sized teams build a company brain, automate workflows, and love their jobs even more." },
    ],
  }),
  component: EnterpriseServices,
});
