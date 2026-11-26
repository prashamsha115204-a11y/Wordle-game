import React, { useEffect } from "react";
import useWordle from "./hooks/useWordle";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import GameModal from "./components/GameModal";

export default function App() {
  const {
    solutionWord,
    currentGuess,
    pastGuesses,
    gameStatus,
    keyboardStatus,
    message,
    handleKeyPress,
    restartGame
  } = useWordle();

  // Listen to physical keyboard input. Cleanup prevents duplicate listeners.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKeyPress]);

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#" aria-label="Midnight Wordle home">
          <span className="brand-mark">W</span>
          <span>MIDNIGHT<span className="brand-light"> WORDLE</span></span>
        </a>
        <div className="top-tag"><span className="live-dot" /> DAILY BRAIN BREAK</div>
      </header>

      <section className="intro">
        <p className="eyebrow">THE 5-LETTER CHALLENGE</p>
        <h1>Find the word.<br /><span>Feel the victory.</span></h1>
        <p className="subtitle">Six tries. Five letters. One little victory waiting for you.</p>
      </section>

      <section className="game-panel">
        <div className="game-meta">
          <div>
            <span className="meta-label">ATTEMPTS</span>
            <strong>{pastGuesses.length}<span className="meta-muted"> / 6</span></strong>
          </div>
          <div className="attempt-dots" aria-label={`${pastGuesses.length} of 6 attempts used`}>
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className={i < pastGuesses.length ? "dot-used" : ""} />
            ))}
          </div>
          <button className="reset-button" onClick={restartGame} title="Start a new game">
            ↻ <span>NEW GAME</span>
          </button>
        </div>

        <GameBoard pastGuesses={pastGuesses} currentGuess={currentGuess} />

        <div className="message-area" aria-live="polite">
          {message || (gameStatus === "IN_PROGRESS" ? "TYPE A WORD AND PRESS ENTER" : "ROUND COMPLETE")}
        </div>

        <Keyboard onKeyPress={handleKeyPress} keyboardStatus={keyboardStatus} />
      </section>

      <section className="how-to">
        <div className="how-title"><span className="sparkle">✳</span> HOW TO PLAY</div>
        <div className="legend">
          <div className="legend-item"><span className="legend-tile correct">A</span><span><b>Right letter</b><small>Right place</small></span></div>
          <div className="legend-item"><span className="legend-tile present">B</span><span><b>Right letter</b><small>Wrong place</small></span></div>
          <div className="legend-item"><span className="legend-tile absent">C</span><span><b>Not in word</b><small>Try another</small></span></div>
        </div>
      </section>

      <footer className="footer">
        <span>MADE FOR CURIOUS MINDS</span>
        <span>ONE WORD. SIX CHANCES. ✦</span>
      </footer>

      <GameModal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        onRestart={restartGame}
      />
    </main>
  );
}
