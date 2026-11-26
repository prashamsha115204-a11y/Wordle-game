import React from "react";
export default function GameModal({ gameStatus, solutionWord, onRestart }) {
  if (gameStatus === "IN_PROGRESS") return null;

  const won = gameStatus === "WON";

  return (
    <div className="modal-backdrop">
      <section className="result-modal" role="dialog" aria-modal="true" aria-labelledby="result-title">
        <div className={`result-icon ${won ? "result-win" : "result-lose"}`}>
          {won ? "✦" : "↗"}
        </div>
        <p className="eyebrow">{won ? "YOU DID IT!" : "NICE TRY!"}</p>
        <h2 id="result-title">{won ? "Word wizard." : "The word was..."}</h2>
        <p className="result-word">{solutionWord}</p>
        <p className="result-copy">
          {won
            ? "You cracked the code. That was seriously clever."
            : "Every great player gets another shot. Ready for round two?"}
        </p>
        <button className="primary-button" onClick={onRestart}>
          Play again <span>↗</span>
        </button>
      </section>
    </div>
  );
}
