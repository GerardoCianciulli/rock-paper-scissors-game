/**
 * Game rules for Rock Paper Scissors Lizard Spock.
 *
 * This module is pure logic: it never touches the DOM, so it can be reused
 * (or unit tested) on its own.
 */

/**
 * The gestures each gesture defeats.
 * Read it as "rock beats lizard and scissors", and so on.
 */
export const BEATS = {
  rock: ["lizard", "scissors"],
  paper: ["rock", "spock"],
  scissors: ["lizard", "paper"],
  lizard: ["paper", "spock"],
  spock: ["rock", "scissors"],
};

/** Every gesture name, in the order they are added to the board. */
export const GESTURES = Object.keys(BEATS);

/**
 * Picks the house's gesture, each with the same chance.
 * @returns {string} One of GESTURES.
 */
export function pickRandomGesture() {
  const index = Math.floor(Math.random() * GESTURES.length);
  return GESTURES[index];
}

/** The possible results of a round, from the player's point of view. */
export const OUTCOMES = {
  WIN: "win",
  LOSE: "lose",
  DRAW: "draw",
};

/**
 * Works out who won the round.
 * @param {string} playerGesture
 * @param {string} houseGesture
 * @returns {string} One of OUTCOMES: a draw when both pick the same gesture.
 */
export function getOutcome(playerGesture, houseGesture) {
  if (playerGesture === houseGesture) return OUTCOMES.DRAW;

  return BEATS[playerGesture].includes(houseGesture)
    ? OUTCOMES.WIN
    : OUTCOMES.LOSE;
}

/**
 * Works out the new score after a round: +1 for a win, -1 for a loss
 * (never below zero), and no change for a draw.
 * @param {number} score Score before the round.
 * @param {string} outcome One of OUTCOMES.
 * @returns {number}
 */
export function getNextScore(score, outcome) {
  if (outcome === OUTCOMES.WIN) return score + 1;
  if (outcome === OUTCOMES.LOSE) return Math.max(0, score - 1);
  return score;
}
