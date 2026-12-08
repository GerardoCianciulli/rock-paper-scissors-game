/**
 * Rules modal component.
 *
 * index.html has two copies of the rules: a full-screen one for mobile and a
 * centred dialog for desktop. The one that opens matches the current layout.
 */

import { isDesktopLayout, showElement, hideElement } from "../helpers.js";

const MOBILE_MODAL = "#mobile-rules";
const DESKTOP_MODAL = "#desktop-rules";

/** Opens the rules modal for the current layout. */
export function openRules() {
  showElement($(isDesktopLayout() ? DESKTOP_MODAL : MOBILE_MODAL));
}

/** Closes both rules modals. */
export function closeRules() {
  hideElement($(`${MOBILE_MODAL}, ${DESKTOP_MODAL}`));
}

/** Connects the "Rules" button and the close (X) buttons. */
export function initRulesModal() {
  $(".rules-btn").on("click", openRules);
  $(".close").on("click", closeRules);
}
