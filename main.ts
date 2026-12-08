import { mkdirSync, writeFileSync } from "node:fs";

// One sentence to grow AgentQuest: a streak shield granted on mint.
// It names a buildable step (grant a one-time shield when a badge is minted),
// and its cause: a single missed day is what kills most streaks, so a shield
// that saves the streak is both a reason to mint and a reason to keep checking in.
const sentence = "Minting a badge should grant a one-time streak shield that forgives one missed daily check-in, because a single missed day kills most streaks — and a shield that saves the streak gives people a reason to mint and to keep checking in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
