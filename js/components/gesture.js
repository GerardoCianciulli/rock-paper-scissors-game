/**
 * Gesture component: the coloured round button with a white disc and an
 * icon in it. It is used on the game board and in the results panels.
 *
 * The colour comes from the gesture's CSS class (.rock, .paper, ...) in
 * style.css.
 */

import { GESTURE_ICONS } from "../gesture-icons.js";

/**
 * Builds the white inner disc that holds a gesture's icon.
 * @param {string} gesture e.g. "rock"
 * @returns {JQuery} <div><svg …/></div>
 */
export function createGestureIcon(gesture) {
  return $("<div>").html(GESTURE_ICONS[gesture]);
}

/**
 * Builds a gesture button for the game board.
 * The id lets style.css place the button on its corner of the pentagon.
 * @param {string} gesture e.g. "rock"
 * @returns {JQuery} <div id="rock" class="button rock"><div><svg …/></div></div>
 */
export function createGestureButton(gesture) {
  return $("<div>", { id: gesture, class: `button ${gesture}` }).append(
    createGestureIcon(gesture),
  );
}

/**
 * Turns an existing button element into the given gesture: sets its colour
 * class and replaces its icon. The results panels use this to show a pick.
 * @param {JQuery} $button
 * @param {string} gesture
 */
export function setGesture($button, gesture) {
  $button
    .attr("class", `button ${gesture}`)
    .empty()
    .append(createGestureIcon(gesture));
}
