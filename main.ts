// Best Excuse for Canceling Plans 10 Minutes Before
// make.fun bounty: u-hamsyh-best-excuse-for-canceling-plans-10-minutes-43afecab
// One cancellation text, 22 words. Specific plant, escalating joke,
// and the rain-check line pays off as a watering pun.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Can't make it. My fern just opened up about its childhood and I " +
  "can't leave mid-breakthrough. Rain check? It'd appreciate the water.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
