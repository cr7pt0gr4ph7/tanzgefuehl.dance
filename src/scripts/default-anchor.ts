/** Scrolls past the hero image shortly after a page has been opened without an explicit `#anchor`. */

const DEFAULT_ANCHOR_ID = "-";
const DELAY_BEFORE_SCROLL_IN_SECONDS = 1;

function isPageAccessedByNavigation(): boolean {
  return (
    // Old API: https://www.w3.org/TR/navigation-timing/#sec-navigation-info-interface
    window.performance.navigation?.type === 0 /* TYPE_NAVIGATE */ ||
    // New API: https://developer.mozilla.org/en-US/docs/Web/API/PerformanceNavigationTiming
    window.performance
      .getEntriesByType("navigation")
      .some((entry) => (entry as PerformanceNavigationTiming).type === "navigate")
  );
}

function scrollToDefaultAnchor(): void {
  const defaultAnchor = document.getElementById(DEFAULT_ANCHOR_ID);
  if (!defaultAnchor) {
    console.debug("Auto-scroll aborted: Target anchor not found in document.");
    return;
  }

  if (defaultAnchor.dataset["scrollToDefaultAnchor"] !== "true") {
    console.debug("Auto-scroll aborted: Auto-scrolling has been disabled via configuration.");
    return;
  }

  if (!isPageAccessedByNavigation() || window.location.hash !== "") {
    console.debug("Auto-scroll aborted: Not a first-time navigation, or user has explicitly specified a target #anchor.");
    return;
  }

  setTimeout(() => {
    if (window.scrollX !== 0) {
      console.debug("Auto-scroll aborted: User-initiated scrolling has been detected.");
      return;
    }

    defaultAnchor.scrollIntoView(/* alignToTop: */ true);
  }, DELAY_BEFORE_SCROLL_IN_SECONDS * 1000);
}

scrollToDefaultAnchor();
