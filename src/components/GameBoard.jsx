import React from "react";
import Row from "./Row";

export default function GameBoard({ pastGuesses, currentGuess }) {
  return (
    <section className="game-board" aria-label="Six rows of five letter tiles">
      {Array.from({ length: 6 }, (_, index) => {
        const isCurrent = index === pastGuesses.length;
        return (
          <Row
            key={index}
            guess={pastGuesses[index] || null}
            currentGuess={isCurrent ? currentGuess : ""}
            isCurrent={isCurrent}
          />
        );
      })}
    </section>
  );
}
