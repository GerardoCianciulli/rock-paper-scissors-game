/**
 * Game board component: the pentagon with one button per gesture, where the
 * player makes a pick.
 */

import { GESTURES } from "../game-rules.js";
import { createGestureButton } from "./gesture.js";

const BOARD = "#gestures";

/**
 * Adds a button for every gesture to the board.
 * @param {(gesture: string) => void} onPick Called with the gesture the
 *   player clicked.
 */
export function renderGestureBoard(onPick) {
  const $board = $(BOARD);

  GESTURES.forEach((gesture) => {
    createGestureButton(gesture)
      .on("click", () => onPick(gesture))
      .appendTo($board);
  });
}

/** Shows the board so the player can pick. */
export function showGestureBoard() {
  $(BOARD).show();
}

/** Hides the board while a round's result is showing. */
export function hideGestureBoard() {
  $(BOARD).hide();
}
