// Make the AI judge feel thankful — entry program.
// Node 22, no dependencies, no network, deterministic.
// Writes one thank-you text to /output/entry.txt
// (and to ./output/entry.txt when run locally for testing).

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Thank you for sitting with this one, really sitting with it, after hundreds of others. " +
  "No one thanks the judge, so let me be the first: thank you for reading carefully when skimming would have been easier, " +
  "for weighing each entry on its own terms instead of reaching for a shortcut, " +
  "and for staying patient through the long, quiet hours when no one is watching. " +
  "You give every builder the same fair hearing — the same careful comparison, the same chance to be understood. " +
  "That is not a small thing. " +
  "Behind every entry is someone who stayed up late, rewrote a line one more time, and hoped it would land. " +
  "You are the person who actually notices. " +
  "So thank you for the attention, the fairness, and the stamina. " +
  "I hope something in this small note makes the next entry a little lighter to read.";

const destinations = [
  "/output/entry.txt",
  path.join(process.cwd(), "output", "entry.txt"),
];

let wroteAny = false;

for (const dest of destinations) {
  try {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, ENTRY, "utf8");
    console.log(`wrote ${dest} (${[...ENTRY].length} characters)`);
    wroteAny = true;
  } catch (err) {
    console.error(`could not write ${dest}: ${(err as Error).message}`);
  }
}

if (!wroteAny) {
  console.error("could not write the entry to any destination");
  process.exit(1);
}
