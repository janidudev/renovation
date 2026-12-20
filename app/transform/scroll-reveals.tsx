"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const revealSelector = "[data-reveal], [data-reveal-group] > *";
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const initiallyObserved = new WeakSet<Element>();

    // Assign stagger index custom property to group children post-hydration
    document.querySelectorAll("[data-reveal-group]").forEach((group) => {
      Array.from(group.children).forEach((child, idx) => {
        (child as HTMLElement).style.setProperty(
          "--reveal-delay",
          Math.min(idx, 7) * 55 + "ms"
        );
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const el = target as HTMLElement;
          if (
            (isIntersecting || boundingClientRect.top < window.innerHeight) &&
            el.dataset.revealState === "pending"
          ) {
            el.dataset.revealState =
              motion.matches && initiallyObserved.has(el) ? "animated" : "shown";
            observer.unobserve(el);
          }
          initiallyObserved.add(el);
        }
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.01 }
    );

    function finish(element: Element, state: string) {
      (element as HTMLElement).dataset.revealState = state;
      observer.unobserve(element);
    }

    function showAnchor() {
      let id = "";
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      if (!id) return;
      const anchor = document.getElementById(id);
      if (!anchor) return;
      const parent = anchor.closest(revealSelector);
      if (parent) finish(parent, "shown");
      anchor.querySelectorAll(revealSelector).forEach((el) => finish(el, "shown"));
    }

    function revealVisibleOrPassed() {
      document
        .querySelectorAll<HTMLElement>('[data-reveal-state="pending"]')
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight - 12) {
            el.dataset.revealState = rect.bottom < 0 ? "shown" : "animated";
            observer.unobserve(el);
          }
        });
    }

    function observeBelowFold() {
      observer.disconnect();
      if (!motion.matches) {
        document.querySelectorAll(revealSelector).forEach((el) => {
          delete (el as HTMLElement).dataset.revealState;
        });
        return;
      }
      showAnchor();
      const targets = document.querySelectorAll(revealSelector);
      targets.forEach((target) => {
        const el = target as HTMLElement;
        if (el.dataset.revealState) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          el.dataset.revealState = "shown";
        } else {
          initiallyObserved.delete(el);
          el.dataset.revealState = "pending";
          observer.observe(el);
        }
      });
    }

    function onFocusIn(event: FocusEvent) {
      const el =
        event.target instanceof Element && event.target.closest(revealSelector);
      if (el) finish(el, "shown");
    }

    observeBelowFold();
    motion.addEventListener("change", observeBelowFold);
    window.addEventListener("hashchange", showAnchor);
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    document.addEventListener("focusin", onFocusIn);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", observeBelowFold);
      window.removeEventListener("hashchange", showAnchor);
      window.removeEventListener("scroll", revealVisibleOrPassed);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [pathname]);

  return null;
}
