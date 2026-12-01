// One Line That Stops Time — make.fun entry (u-rainaaprilia-one-line-that-stops-time-ba4865a9)
//
// Writes a single arresting line of text (1-100 characters) to /output/entry.txt.
// The line is original work, written for this competition: one concrete image,
// no setup, that stops a reader mid-scroll.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The elevator doors opened on the wrong floor — and my dead father stepped in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
