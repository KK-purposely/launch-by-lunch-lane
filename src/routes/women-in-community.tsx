import { createFileRoute } from "@tanstack/react-router";
import WomenInCommunity from "@/pages/WomenInCommunity";

export const Route = createFileRoute("/women-in-community")({
  component: WomenInCommunity,
});
