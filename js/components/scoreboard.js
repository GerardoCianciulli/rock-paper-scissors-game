/**
 * Scoreboard component: the white score box in the header.
 */

/**
 * Shows the score in the header.
 * @param {number} score
 */
export function renderScore(score) {
  $(".score span").text(score);
}
