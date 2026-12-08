/**
 * Small helpers shared by the UI components.
 *
 * jQuery (`$`) is loaded globally by index.html before any module runs.
 */

import { DESKTOP_BREAKPOINT } from "./config.js";

/* ---------- Layout ---------- */

// Uses the same media query as style.css, so JS and CSS agree on the layout.
const desktopMediaQuery = window.matchMedia(
  `(min-width: ${DESKTOP_BREAKPOINT}px)`,
);

/**
 * Checks whether the desktop layout is showing.
 * @returns {boolean}
 */
export function isDesktopLayout() {
  return desktopMediaQuery.matches;
}

/* ---------- Visibility ---------- */
// Panels and modals are toggled with the `.hide` and `.show-flex` utility
// classes from style.css. Always add one class and remove the other.

/**
 * Shows the element(s) as a flex container.
 * @param {JQuery} $element
 */
export function showElement($element) {
  $element.removeClass("hide").addClass("show-flex");
}

/**
 * Hides the element(s).
 * @param {JQuery} $element
 */
export function hideElement($element) {
  $element.removeClass("show-flex").addClass("hide");
}

/* ---------- Timing ---------- */

/**
 * Waits before going on. Use it with `await`.
 * @param {number} ms Milliseconds to wait.
 * @returns {Promise<void>}
 */
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
