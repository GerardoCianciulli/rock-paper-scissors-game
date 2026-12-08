# Frontend Mentor - Rock, Paper, Scissors Solution

![Design preview for the Rock, Paper, Scissors coding challenge](./assets/design/desktop-preview.jpg)

This is a solution to the [Rock, Paper, Scissors game challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rock-paper-scissors-game-pTgwgvgH). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Rules](#rules)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Build out a Rock, Paper, Scissors game and get it looking as close to the figma design as possible.

Your users should be able to:

- View the optimal layout for the game depending on their device's screen size (mobile or desktop)
- Play Rock, Paper, Scissors, Lizard, Spock against the computer
- Maintain the state of the score after refreshing the browser

### Rules

If the player wins, they gain 1 point. If the computer wins, the player loses one point. If both pick the same gesture, the round is a draw and the score stays the same.

- Scissors beats Paper
- Paper beats Rock
- Rock beats Lizard
- Lizard beats Spock
- Spock beats Scissors
- Scissors beats Lizard
- Paper beats Spock
- Rock beats Scissors
- Lizard beats Paper
- Spock beats Rock

![Design preview for the Rock, Paper, Scissors coding challenge](./assets/design/desktop-rules-modal-bonus.jpg)

### Links

- Live Site URL: [github pages](https://gerardocianciulli.github.io/rock-paper-scissors-game/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Normalize CSS
- Flexbox
- CSS Grid
- JavaScript ES modules
- jQuery
- HTML Web Storage API
- Media Queries
- Mobile-first approach

### What I learned

**Splitting JavaScript into ES modules**

I split the game from one large script into small modules, each with one job. The game rules are pure functions with no DOM code, so they are easy to read and could be reused or tested on their own:

```js
// js/game-rules.js
export const BEATS = {
  rock: ["lizard", "scissors"],
  paper: ["rock", "spock"],
  scissors: ["lizard", "paper"],
  lizard: ["paper", "spock"],
  spock: ["rock", "scissors"],
};

export function getOutcome(playerGesture, houseGesture) {
  if (playerGesture === houseGesture) return OUTCOMES.DRAW;

  return BEATS[playerGesture].includes(houseGesture)
    ? OUTCOMES.WIN
    : OUTCOMES.LOSE;
}
```

The entry file imports what it needs, and `index.html` loads it with `type="module"`. Modules don't load from `file://`, so the page has to be served over HTTP, for example with `python3 -m http.server`.

```html
<script type="module" src="rock-paper-scissors-lizard-spock.js"></script>
```

**Sequencing a round with async/await**

Nested `setTimeout` callbacks were hard to follow. A small `wait()` helper that returns a Promise lets each round read from top to bottom:

```js
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function playRound(playerGesture) {
  const houseGesture = pickRandomGesture();
  showPlayerPick(playerGesture);

  await wait(HOUSE_PICK_DELAY);
  showHousePick(houseGesture);

  await wait(RESULT_DELAY);
  showOutcome(getOutcome(playerGesture, houseGesture));
}
```

**CSS custom properties for component variants**

Each gesture used to have two nearly identical rule blocks (colour and winner state). Now each gesture class only sets two custom properties, and one shared rule draws every variant:

```css
.rock {
  --gesture-color: var(--clr-red);
  --gesture-shadow: var(--clr-red-shadow);
}

.rock,
.paper,
.scissors,
.lizard,
.spock {
  background-color: var(--gesture-color);
  box-shadow:
    0 0.3125rem hsl(0, 0%, 0%, 0.25),
    0 0.3125rem var(--gesture-shadow);
}
```

**The Web Storage API stores strings**

`localStorage` always returns a string (or `null`), so a `typeof value === "number"` check never passes. The saved score has to be turned back into a number:

```js
const saved = Number.parseInt(localStorage.getItem(SCORE_STORAGE_KEY), 10);
return Number.isNaN(saved) ? 0 : saved;
```

## Author

- Portfolio - [Gerardo Cianciulli](https://www.behance.net/gerardo-cianciulli)
- Frontend Mentor - [Gerardo Cianciulli](https://www.frontendmentor.io/profile/GerardoCianciulli)
- Linkedin - [Gerardo Cianciulli](https://www.linkedin.com/in/gerardo-cianciulli/)
