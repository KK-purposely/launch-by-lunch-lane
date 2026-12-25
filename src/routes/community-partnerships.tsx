import { createFileRoute } from "@tanstack/react-router";
import CommunityPartnerships from "@/pages/CommunityPartnerships";

export const Route = createFileRoute("/community-partnerships")({
  component: CommunityPartnerships,
});
