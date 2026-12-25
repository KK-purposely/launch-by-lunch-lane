import { createFileRoute } from "@tanstack/react-router";
import ogImage from "@/assets/og-free-upskilling.jpg.asset.json";
import { freeUpskillingMAJsonLd } from "@/lib/structured-data";
import FreeUpskillingMA from "@/pages/FreeUpskillingMA";

export const Route = createFileRoute("/comm-corp-express-ai-training-in-ma")({
  head: () => ({
    meta: [
      { title: "Free Upskilling MA | Workforce Training Fund | Launch by Lunch" },
      { name: "description", content: "Massachusetts small businesses can access up to $15,000 per year in free AI and workforce upskilling through the Workforce Training Fund Express Program. Launch by Lunch is an official partner." },
      { property: "og:title", content: "Free Upskilling MA | Workforce Training Fund | Launch by Lunch" },
      { property: "og:description", content: "Massachusetts small businesses can access up to $15,000 per year in free AI and workforce upskilling through the Workforce Training Fund Express Program. Launch by Lunch is an official partner." },
      { property: "og:url", content: "https://launchbylunch.co/comm-corp-express-ai-training-in-ma" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `https://launchbylunch.co${ogImage.url}` },
      { property: "og:image:width", content: "1216" },
      { property: "og:image:height", content: "640" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Free Upskilling MA | Workforce Training Fund | Launch by Lunch" },
      { name: "twitter:description", content: "Massachusetts small businesses can access up to $15,000 per year in free AI and workforce upskilling through the Workforce Training Fund Express Program. Launch by Lunch is an official partner." },
      { name: "twitter:image", content: `https://launchbylunch.co${ogImage.url}` },
    ],
    links: [{ rel: "canonical", href: "https://launchbylunch.co/comm-corp-express-ai-training-in-ma" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(freeUpskillingMAJsonLd) },
    ],
  }),
  component: FreeUpskillingMA,
});
