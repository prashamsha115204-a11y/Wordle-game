// Every answer in this list has exactly five letters.
export const WORDS = [
  "apple", "brave", "candy", "dream", "flame",
  "grape", "heart", "ivory", "jolly", "lemon",
  "magic", "night", "ocean", "peace", "queen",
  "river", "smile", "tiger", "ultra", "vivid",
  "water", "youth", "zebra", "cloud", "dance",
  "fairy", "glory", "honey", "piano", "shine"
];

export function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * WORDS.length);
  return WORDS[randomIndex].toUpperCase();
}
