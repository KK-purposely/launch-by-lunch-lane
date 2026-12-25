import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/pages/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Launch by Lunch | Talk to Our Team" },
      { name: "description", content: "Reach out to Launch by Lunch about AI advisory, accelerators, workshops, or partnerships. We respond to every inquiry and help connect you with the right next step." },
      { property: "og:title", content: "Contact Launch by Lunch | Talk to Our Team" },
      { property: "og:description", content: "Get in touch about AI advisory, accelerators, workshops, or partnerships." },
      { property: "og:url", content: "https://launchbylunch.co/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/contact" }],
  }),
  component: Contact,
});
