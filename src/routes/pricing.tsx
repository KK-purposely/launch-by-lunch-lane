import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept working: sends visitors on to /services.
export const Route = createFileRoute("/pricing")({
  beforeLoad: () => {
    throw redirect({ to: "/services", replace: true });
  },
});
