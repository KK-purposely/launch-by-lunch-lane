import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ReferralSourceSelect from "@/components/ReferralSourceSelect";

afterEach(cleanup);
describe("Optional referral question", () => {
  it("does not block a form with an empty answer", () => {
    const { container } = render(<form><ReferralSourceSelect id="referral" value="" onChange={vi.fn()} /></form>);
    expect(container.querySelector("form")?.checkValidity()).toBe(true);
    expect(screen.getByRole("combobox", { name: "How did you find us?" })).not.toHaveAttribute("aria-required", "true");
  });
  it("returns to the placeholder when the controlled value is reset", () => {
    const change = vi.fn();
    const { rerender } = render(<ReferralSourceSelect id="referral" value="LinkedIn" onChange={change} />);
    expect(screen.getByRole("combobox")).toHaveTextContent("LinkedIn");
    rerender(<ReferralSourceSelect id="referral" value="" onChange={change} />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Select one");
  });
});
