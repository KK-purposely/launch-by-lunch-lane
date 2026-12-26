import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/claude-code")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: `/claude-code-ai-training${location.searchStr}`,
      statusCode: 301,
      replace: true,
    });
  },
});
