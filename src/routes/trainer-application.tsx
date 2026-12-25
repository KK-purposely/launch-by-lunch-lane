import { createFileRoute } from "@tanstack/react-router";
import Trainers from "@/pages/Trainers";

export const Route = createFileRoute("/trainer-application")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "Trainer Application | Launch by Lunch" },
      { name: "description", content: "Join the Launch by Lunch trainer network. Lead AI workshops, get paid well, and let us handle everything else." },
    ],
  }),
  component: Trainers,
});
