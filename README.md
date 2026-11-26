# Midnight Wordle – React Assignment

A responsive five-letter word guessing game built with React and Vite.

## Requirements
- Exactly 6 guess rows and 5 tiles in each row.
- Physical keyboard and clickable on-screen keyboard.
- Alphabetical input only, maximum 5 letters per guess.
- Backspace and Enter support.
- Correct (green), present (yellow), and absent (gray) feedback.
- Keyboard colors sync with submitted guesses.
- Win/loss modal and restart button.
- Centralized game state in a custom `useWordle` hook.

## Run the project
1. Install Node.js (LTS) from https://nodejs.org/
2. Extract the ZIP file.
3. Open the `wordle-game` folder in VS Code.
4. Open Terminal > New Terminal.
5. Run `npm install`.
6. Run `npm run dev`.
7. Open the local URL printed in the terminal (usually http://localhost:5173).

## Build check
Run `npm run build` to create the production build in `dist/`.

## Project architecture
- `src/data/words.js`: five-letter answer list and random answer picker.
- `src/utils/checkGuess.js`: two-pass letter evaluation algorithm.
- `src/hooks/useWordle.js`: solution, current guess, past guesses, game status, keyboard status, input and restart logic.
- `src/components/`: reusable Tile, Row, GameBoard, Keyboard and GameModal components.
- `src/App.jsx`: composes the components and registers the physical keyboard listener.
- `src/App.css`: responsive visual design and tile/key states.

## 3–5 minute walkthrough video plan
Record your screen while the game is running in the browser. Show:
1. The full 6 × 5 board and explain the component layout.
2. Type a partial guess with the physical keyboard, then use Backspace.
3. Enter a five-letter guess and show the green/yellow/gray feedback.
4. Click letters on the virtual keyboard and submit with its Enter key.
5. Point out that keyboard colors update after a guess.
6. Demonstrate a win and a loss (for a loss, use six guesses that do not match the answer).
7. Click Play Again and show that the board and keyboard reset.

Tip: To make the demo predictable, temporarily set the initial solution in `useWordle.js` to `CRANE` while recording, then restore the random `getRandomWord()` initializer before submitting. Do not leave a fixed answer in the final version unless your teacher permits it.
