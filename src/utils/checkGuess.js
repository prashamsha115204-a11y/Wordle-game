// Returns one status for each letter: correct, present, or absent.
// Two passes handle repeated letters fairly.
export function checkGuess(guess, solutionWord) {
  const result = Array(5).fill("absent");
  const remainingLetters = {};

  // Count how many times each letter appears in the solution.
  for (const letter of solutionWord) {
    remainingLetters[letter] = (remainingLetters[letter] || 0) + 1;
  }

  // Pass 1: mark exact-position matches first (green).
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solutionWord[i]) {
      result[i] = "correct";
      remainingLetters[guess[i]] -= 1;
    }
  }

  // Pass 2: mark letters found elsewhere (yellow).
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;

    const letter = guess[i];
    if (remainingLetters[letter] > 0) {
      result[i] = "present";
      remainingLetters[letter] -= 1;
    }
  }

  return result;
}
