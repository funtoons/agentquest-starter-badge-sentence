import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Mint a starter badge at every first check-in with one empty slot only a friend's first check-in can fill, then add a mark for each day both return, so one mint recruits a second user and the unfinished badge pulls both back tomorrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
