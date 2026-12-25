import { createFileRoute } from "@tanstack/react-router";
import TearDown from "@/pages/TearDown";

export const Route = createFileRoute("/teardown")({
  component: TearDown,
});
