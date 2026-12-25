import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept working: sends visitors on to /trainer-application.
export const Route = createFileRoute("/trainers")({
  beforeLoad: () => {
    throw redirect({ to: "/trainer-application", replace: true });
  },
});
