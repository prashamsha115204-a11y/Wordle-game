import React from "react";
export default function Tile({ letter = "", status = "", index = 0, active = false }) {
  const className = [
    "tile",
    status ? `tile-${status}` : "",
    letter ? "tile-filled" : "",
    active && letter ? "tile-pop" : ""
  ].filter(Boolean).join(" ");

  return (
    <div className={className} style={{ "--tile-index": index }}>
      {letter}
    </div>
  );
}
