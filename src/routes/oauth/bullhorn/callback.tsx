import { createFileRoute } from "@tanstack/react-router";
import BullhornCallback from "@/pages/BullhornCallback";

export const Route = createFileRoute("/oauth/bullhorn/callback")({
  head: () => ({
    meta: [
      { title: "Authorization complete" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: BullhornCallback,
});
