import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: An Alien's Verdict — a one-star review of planet
// Earth filed by a disappointed alien tourist. Two sentences: the
// verdict, then one specific grievance — humans sit in rush-hour
// traffic voluntarily, every day, like it's a hobby. The alien voice
// comes from treating a commute as a bizarre local custom.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "One star. The locals call it 'rush hour' and then sit in it voluntarily every single day, like traffic is a hobby they pay for with their lives."
);
