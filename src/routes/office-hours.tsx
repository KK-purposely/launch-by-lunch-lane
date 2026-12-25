import { createFileRoute } from "@tanstack/react-router";
import OfficeHours from "@/pages/OfficeHours";

export const Route = createFileRoute("/office-hours")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "Office Hours - Launch by Lunch" },
      { name: "description", content: "Join our weekly office hours for non-technical founders. Get expert guidance on building AI-powered products without coding." },
      { property: "og:title", content: "Office Hours - Launch by Lunch" },
      { property: "og:description", content: "Join our weekly office hours for non-technical founders. Get expert guidance on building AI-powered products without coding." },
      { property: "og:image", content: "https://cdn.launchbylunch.co/banners/tear_down_services.png" },
      { property: "og:url", content: "https://launchbylunch.co/office-hours" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Office Hours - Launch by Lunch" },
      { name: "twitter:description", content: "Join our weekly office hours for non-technical founders. Get expert guidance on building AI-powered products without coding." },
      { name: "twitter:image", content: "https://cdn.launchbylunch.co/banners/tear_down_services.png" },
    ],
  }),
  component: OfficeHours,
});
