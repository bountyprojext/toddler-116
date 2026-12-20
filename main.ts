// Hostage negotiation, toddler style: Papa's work shoe sits in the
// potty, and the flush handle is the leverage. Ransom is absurd.
import { mkdirSync, writeFileSync } from "node:fs";

const plea: string[] = [
  "Papa, your 1 work shoe in my potty, splash-splash. 3 cookies,",
  "no bath, shoe out. No deal, I flush-flush, bye shoe!",
];

const spokenLine = plea.join(" ");

function checkGate(line: string): void {
  if (line.includes("\n")) {
    throw new Error("negotiation must stay on one line");
  }
  if (line.trim().length === 0 || line.length > 120) {
    throw new Error(`line length ${line.length} is outside the 1-120 gate`);
  }
}

// File the ransom note where the judge reads it, one line only, and
// read it aloud once so Papa cannot pretend he did not hear the deal.
checkGate(spokenLine);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", spokenLine + "\n", "utf8");
console.log(spokenLine);
console.log(`(${spokenLine.length} characters)`);
