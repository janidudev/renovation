function initScrollReveals() {
  const revealSelector = "[data-reveal]";
  const triggerInset = 72;
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const initiallyObserved = new WeakSet();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && target.dataset.revealState === "pending") {
          finish(
            target,
            motion.matches && initiallyObserved.has(target) ? "animated" : "shown",
          );
        }
        initiallyObserved.add(target);
      }
    },
    { rootMargin: `0px 0px -${triggerInset}px 0px` },
  );

  function finish(element, state) {
    element.dataset.revealState = state;
    observer.unobserve(element);
  }

  function showAnchor() {
    let id;
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    const anchor = document.getElementById(id);
    if (!anchor) return;
    const parent = anchor.closest(revealSelector);
    if (parent) finish(parent, "shown");
    anchor
      .querySelectorAll(revealSelector)
      .forEach((element) => finish(element, "shown"));
  }

  function observeBelowFold() {
    observer.disconnect();
    if (!motion.matches) {
      document
        .querySelectorAll('[data-reveal-state="animated"]')
        .forEach((element) => finish(element, "shown"));
      document
        .querySelectorAll('[data-reveal-state="pending"]')
        .forEach((element) => {
          delete element.dataset.revealState;
        });
      return;
    }
    showAnchor();
    const targets = document.querySelectorAll(
      "[data-reveal]:not([data-reveal-state])",
    );
    for (const target of targets) {
      initiallyObserved.delete(target);
      target.dataset.revealState = "pending";
      observer.observe(target);
    }
  }

  observeBelowFold();
  motion.addEventListener("change", observeBelowFold);
  window.addEventListener("hashchange", showAnchor);
  document.addEventListener("focusin", (event) => {
    const element =
      event.target instanceof Element && event.target.closest(revealSelector);
    if (element) finish(element, "shown");
  });
}

if ("IntersectionObserver" in window) initScrollReveals();
