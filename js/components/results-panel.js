/**
 * Results panel component: shows "You picked" and "The house picked", then
 * the outcome and the "Play again" button.
 *
 * index.html has two results panels (.mobile-results and .desktop-results)
 * because the two layouts order things differently. Both are updated
 * together, but only the one for the current layout is shown.
 */

import { isDesktopLayout, showElement, hideElement } from "../helpers.js";
import { OUTCOMES } from "../game-rules.js";
import { setGesture } from "./gesture.js";

const PANELS = ".mobile-results, .desktop-results";
const PLAYER_PICK = ".player > .button";
const HOUSE_PICK = ".house > .button";
const PLAY_AGAIN = ".play-again";

/** Text shown above the "Play again" button for each outcome. */
const OUTCOME_MESSAGES = {
  [OUTCOMES.WIN]: "You win",
  [OUTCOMES.LOSE]: "You lose",
  [OUTCOMES.DRAW]: "Draw",
};

/**
 * Shows the results panel for the current layout with the player's pick in it.
 * @param {string} gesture
 */
export function showPlayerPick(gesture) {
  showElement($(isDesktopLayout() ? ".desktop-results" : ".mobile-results"));
  setGesture($(PLAYER_PICK), gesture);
}

/**
 * Replaces the house's empty placeholder circle with its pick.
 * @param {string} gesture
 */
export function showHousePick(gesture) {
  setGesture($(HOUSE_PICK), gesture);
}

/**
 * Shows the outcome message and the "Play again" button, and highlights the
 * winning pick. A draw has no winner, so nothing is highlighted.
 * @param {string} outcome One of OUTCOMES.
 */
export function showOutcome(outcome) {
  if (outcome === OUTCOMES.WIN) $(PLAYER_PICK).addClass("winner");
  if (outcome === OUTCOMES.LOSE) $(HOUSE_PICK).addClass("winner");

  $(`${PLAY_AGAIN} > p`).text(OUTCOME_MESSAGES[outcome]);
  showElement($(PLAY_AGAIN));
}

/** Clears both picks and hides the panels, ready for the next round. */
export function resetResults() {
  $(PLAYER_PICK).attr("class", "button").empty();
  $(HOUSE_PICK).attr("class", "button button-preview").empty();
  hideElement($(PLAY_AGAIN));
  hideElement($(PANELS));
}

/**
 * Runs a callback when the player clicks "Play again".
 * @param {() => void} handler
 */
export function onPlayAgain(handler) {
  $(`${PLAY_AGAIN} > button`).on("click", handler);
}
