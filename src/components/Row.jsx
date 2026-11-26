import React from "react";
import Tile from "./Tile";

export default function Row({ guess, currentGuess = "", isCurrent = false }) {
  const letters = guess ? guess.word.split("") : currentGuess.split("");

  return (
    <div className={`game-row ${isCurrent ? "current-row" : ""}`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={letters[index] || ""}
          status={guess ? guess.result[index] : ""}
          index={index}
          active={isCurrent}
        />
      ))}
    </div>
  );
}
