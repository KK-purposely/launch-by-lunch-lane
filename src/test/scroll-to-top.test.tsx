import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ScrollToTop from "@/components/ScrollToTop";

const location = vi.hoisted(() => ({ pathname: "/", hash: "" }));
vi.mock("@/lib/router-compat", () => ({ useLocation: () => location }));

const scrollTo = vi.fn<Window["scrollTo"]>();
const scrollIntoView = vi.fn<Element["scrollIntoView"]>();
beforeEach(() => {
  location.pathname = "/";
  location.hash = "";
  scrollTo.mockClear();
  scrollIntoView.mockClear();
  Object.defineProperty(window, "scrollTo", { configurable: true, writable: true, value: scrollTo });
  Element.prototype.scrollIntoView = scrollIntoView;
});
afterEach(() => {
  cleanup();
  document.body.replaceChildren();
});

describe("Page scrolling", () => {
  it("keeps scrolling to the top when the address has no hash", () => {
    const { rerender } = render(<ScrollToTop />);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0 });
    scrollTo.mockClear();
    location.pathname = "/services";
    rerender(<ScrollToTop />);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0 });
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("scrolls to the named card instead of the top and follows hash changes", () => {
    const chief = document.createElement("article");
    chief.id = "chief-of-staff";
    const monthly = document.createElement("article");
    monthly.id = "monthly-support";
    document.body.append(chief, monthly);
    location.pathname = "/services";
    location.hash = "chief-of-staff";
    const { rerender } = render(<ScrollToTop />);
    expect(scrollIntoView.mock.instances[0]).toBe(chief);
    expect(scrollIntoView).toHaveBeenCalledWith({ block: "start" });
    location.hash = "#monthly-support";
    rerender(<ScrollToTop />);
    expect(scrollIntoView.mock.instances[1]).toBe(monthly);
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("waits for a hash target when the new page has not rendered yet", async () => {
    location.pathname = "/services";
    location.hash = "monthly-support";
    render(<ScrollToTop />);
    expect(scrollTo).not.toHaveBeenCalled();
    const monthly = document.createElement("article");
    monthly.id = "monthly-support";
    document.body.append(monthly);
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledWith({ block: "start" }));
    expect(scrollIntoView.mock.instances[0]).toBe(monthly);
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
