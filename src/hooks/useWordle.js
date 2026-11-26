import { useCallback, useState } from "react";
import { getRandomWord } from "../data/words";
import { checkGuess } from "../utils/checkGuess";

const MAX_ATTEMPTS = 6;
const WORD_LENGTH = 5;

export default function useWordle() {
  const [solutionWord, setSolutionWord] = useState(() => getRandomWord());
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [keyboardStatus, setKeyboardStatus] = useState({});
  const [message, setMessage] = useState("");

  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "ENTER") {
      if (currentGuess.length !== WORD_LENGTH) {
        setMessage("Your guess needs 5 letters!");
        return;
      }

      const evaluation = checkGuess(currentGuess, solutionWord);
      const nextGuesses = [...pastGuesses, {
        word: currentGuess,
        result: evaluation
      }];
      setPastGuesses(nextGuesses);
      setCurrentGuess("");
      setMessage("");

      // Keep the strongest status each letter has earned.
      const priority = { absent: 1, present: 2, correct: 3 };
      setKeyboardStatus((previous) => {
        const updated = { ...previous };
        currentGuess.split("").forEach((letter, index) => {
          const newStatus = evaluation[index];
          if (!updated[letter] || priority[newStatus] > priority[updated[letter]]) {
            updated[letter] = newStatus;
          }
        });
        return updated;
      });

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (nextGuesses.length === MAX_ATTEMPTS) {
        setGameStatus("LOST");
      }
      return;
    }

    if (key === "BACKSPACE" || key === "Backspace") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      setMessage("");
      return;
    }

    if (/^[a-zA-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess((previous) => (previous + key.toUpperCase()).slice(0, WORD_LENGTH));
      setMessage("");
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  const restartGame = useCallback(() => {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setKeyboardStatus({});
    setMessage("");
  }, []);

  return {
    solutionWord,
    currentGuess,
    pastGuesses,
    gameStatus,
    keyboardStatus,
    message,
    handleKeyPress,
    restartGame
  };
}
