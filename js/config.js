/**
 * Shared configuration values used across the game.
 * Change a value here and every module that imports it picks it up.
 */

/**
 * Viewport width (in px) at which the desktop layout kicks in.
 * Keep this in sync with the `@media (min-width: 725px)` query in style.css.
 */
export const DESKTOP_BREAKPOINT = 725;

/** localStorage key used to keep the player's score between visits. */
export const SCORE_STORAGE_KEY = "rock-paper-scissors-lizard-spock";

/** Pause (ms) between the player's pick and the house revealing its pick. */
export const HOUSE_PICK_DELAY = 250;

/** Pause (ms) between the house's pick and announcing the winner. */
export const RESULT_DELAY = 500;
