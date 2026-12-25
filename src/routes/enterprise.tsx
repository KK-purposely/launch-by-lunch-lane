import { createFileRoute } from "@tanstack/react-router";
import Enterprise from "@/pages/Enterprise";

export const Route = createFileRoute("/enterprise")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "Enterprise AI Services | Launch by Lunch" },
      { name: "description", content: "We help small and medium-sized businesses adopt AI in a way that actually makes sense, saving money, making teams happier, and future-proofing your business." },
    ],
  }),
  component: Enterprise,
});
