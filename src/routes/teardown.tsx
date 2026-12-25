import { createFileRoute } from "@tanstack/react-router";
import TearDown from "@/pages/TearDown";

export const Route = createFileRoute("/teardown")({
  head: () => ({
    meta: [{ name: "robots", content: "noindex, nofollow" }],
  }),
  component: TearDown,
});
