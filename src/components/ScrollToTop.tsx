import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0 });
      return;
    }

    const scrollToHash = () => {
      const element = document.getElementById(decodeURIComponent(hash.replace(/^#/, "")));
      if (!element) return false;
      element.scrollIntoView({ block: "start" });
      return true;
    };

    if (scrollToHash()) return;
    const observer = new MutationObserver(() => {
      if (scrollToHash()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
