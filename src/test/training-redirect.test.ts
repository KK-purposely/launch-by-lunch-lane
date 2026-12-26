import { isRedirect } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { Route } from "@/routes/claude-code";

describe("Legacy training address", () => {
  it.each([
    ["", "/claude-code-ai-training"],
    ["?utm_source=test", "/claude-code-ai-training?utm_source=test"],
    ["?utm_source=test&utm_campaign=a%20b", "/claude-code-ai-training?utm_source=test&utm_campaign=a%20b"],
  ])("permanently forwards with the original query %s", (searchStr, destination) => {
    const beforeLoad = Route.options.beforeLoad;
    if (typeof beforeLoad !== "function") throw new Error("Missing training forward");
    let caught: unknown;
    try {
      Reflect.apply(beforeLoad, undefined, [{ location: { searchStr } }]);
    } catch (error) {
      caught = error;
    }
    expect(isRedirect(caught)).toBe(true);
    if (!isRedirect(caught)) throw new Error("Expected a redirect response");
    expect(caught.status).toBe(301);
    expect(caught.headers.get("Location")).toBe(destination);
    expect(caught.options.replace).toBe(true);
  });
});
