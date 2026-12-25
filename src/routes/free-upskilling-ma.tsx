import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept working: sends visitors on to /comm-corp-express-ai-training-in-ma.
export const Route = createFileRoute("/free-upskilling-ma")({
  beforeLoad: () => {
    throw redirect({ to: "/comm-corp-express-ai-training-in-ma", replace: true });
  },
});
