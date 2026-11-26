import { writeFileSync, mkdirSync } from "node:fs";

// Funniest Forecast for a City That Isn't
// One weather-forecast line (<=120 chars) for a city that does not exist.
// Template F3: concrete details (42C, 0% rain, 100% chance) + an invented
// city + an escalating punchline — the town's only cloud files for
// relocation. Single angle, lands on first read.

const contenders = [
  "Today in Zorbania: sunny, 38°C, with a 90% chance of rain the clouds already apologised for.",
  "Forecast for Zorbania: 42°C, 0% rain, 100% chance the town's only cloud files for relocation.",
];

const entry = contenders[contenders.length - 1];

if (entry.length > 120) throw new Error(`entry too long: ${entry.length} chars`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
