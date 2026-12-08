/**
 * Saves and loads the player's score with the Web Storage API, so the
 * score survives a page refresh.
 */

import { SCORE_STORAGE_KEY } from "./config.js";

/**
 * Reads the saved score.
 * @returns {number} The saved score, or 0 if nothing (valid) is saved.
 */
export function loadScore() {
  try {
    // localStorage only stores strings, so turn the value back into a number.
    const saved = Number.parseInt(localStorage.getItem(SCORE_STORAGE_KEY), 10);
    return Number.isNaN(saved) ? 0 : saved;
  } catch {
    // localStorage can be missing or blocked (e.g. by privacy settings).
    console.warn("Web Storage is unavailable, so the score starts at 0.");
    return 0;
  }
}

/**
 * Saves the score.
 * @param {number} score
 */
export function saveScore(score) {
  try {
    localStorage.setItem(SCORE_STORAGE_KEY, String(score));
  } catch {
    console.warn("Web Storage is unavailable, so the score was not saved.");
  }
}
