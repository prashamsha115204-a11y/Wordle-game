import React from "react";
const KEY_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"]
];

export default function Keyboard({ onKeyPress, keyboardStatus }) {
  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="key-row" key={rowIndex}>
          {row.map((key) => {
            const status = keyboardStatus[key] || "";
            const wide = key === "ENTER" || key === "BACKSPACE";
            return (
              <button
                type="button"
                key={key}
                className={`key ${wide ? "key-wide" : ""} ${status ? `key-${status}` : ""}`}
                onClick={() => onKeyPress(key)}
                aria-label={key === "BACKSPACE" ? "Backspace" : key}
              >
                {key === "BACKSPACE" ? "⌫" : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
