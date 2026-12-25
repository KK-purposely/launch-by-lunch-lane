import { createFileRoute } from "@tanstack/react-router";
import MembersOnly from "@/pages/MembersOnly";

export const Route = createFileRoute("/members")({
  head: () => ({
    meta: [
      { title: "Members Area | Launch by Lunch" },
      { name: "description", content: "Password-protected members area for the Launch by Lunch community with exclusive videos, resources, and learning content." },
      { name: "robots", content: "noindex,nofollow" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/members" }],
  }),
  component: MembersOnly,
});
