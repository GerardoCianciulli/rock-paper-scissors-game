/**
 * Rock Paper Scissors Lizard Spock: entry point.
 *
 * Connects the UI components and runs a round of the game:
 *   1. The player clicks a gesture on the board.
 *   2. After a short pause the house shows its random pick.
 *   3. After another pause the winner is highlighted and the score updated
 *      (a draw has no winner and leaves the score as it is).
 *
 * index.html loads this file as an ES module (type="module"). Module scripts
 * run after the page has loaded, so the DOM is ready here. jQuery is loaded
 * before it as a normal script and is available as the global `$`.
 *
 * Folder structure:
 *   js/config.js            shared constants (breakpoint, delays, storage key)
 *   js/game-rules.js        who beats whom, outcome, scoring (no DOM)
 *   js/gesture-icons.js     SVG icon for each gesture
 *   js/score-storage.js     keeps the score in localStorage
 *   js/helpers.js           layout check, show/hide, wait()
 *   js/components/          UI pieces: gesture, board, scoreboard,
 *                           results panel, rules modal
 */

import { HOUSE_PICK_DELAY, RESULT_DELAY } from "./js/config.js";
import {
  pickRandomGesture,
  getOutcome,
  getNextScore,
} from "./js/game-rules.js";
import { loadScore, saveScore } from "./js/score-storage.js";
import { wait } from "./js/helpers.js";
import {
  renderGestureBoard,
  showGestureBoard,
  hideGestureBoard,
} from "./js/components/gesture-board.js";
import { renderScore } from "./js/components/scoreboard.js";
import { initRulesModal, closeRules } from "./js/components/rules-modal.js";
import {
  showPlayerPick,
  showHousePick,
  showOutcome,
  resetResults,
  onPlayAgain,
} from "./js/components/results-panel.js";

/* ---------- State ---------- */

let score = loadScore();

// Goes up by one every time a round starts or the board is reset. A round
// that is still waiting checks this to see if it was cancelled meanwhile
// (for example by a window resize).
let roundId = 0;

/* ---------- Game flow ---------- */

/**
 * Plays one round after the player picks a gesture.
 * @param {string} playerGesture
 */
async function playRound(playerGesture) {
  const thisRound = ++roundId;
  const houseGesture = pickRandomGesture();

  hideGestureBoard();
  showPlayerPick(playerGesture);

  await wait(HOUSE_PICK_DELAY);
  if (thisRound !== roundId) return; // board was reset, so stop
  showHousePick(houseGesture);

  await wait(RESULT_DELAY);
  if (thisRound !== roundId) return;

  const outcome = getOutcome(playerGesture, houseGesture);
  showOutcome(outcome);

  score = getNextScore(score, outcome);
  renderScore(score);
  saveScore(score);
}

/** Clears the results and shows the board for a new pick. */
function resetBoard() {
  roundId++; // cancels any round that is still waiting
  resetResults();
  showGestureBoard();
}

/* ---------- Start-up ---------- */

function init() {
  renderScore(score);
  renderGestureBoard(playRound);
  initRulesModal();
  onPlayAgain(resetBoard);

  // Mobile and desktop use different markup for the results and the rules.
  // When the window is resized, close everything and go back to the board
  // so nothing from the other layout stays on screen.
  window.addEventListener("resize", () => {
    closeRules();
    resetBoard();
  });
}

init();
