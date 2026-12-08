import { mkdirSync, writeFileSync } from "node:fs";

const sentence = "Give every badge minter a one-time streak shield that forgives a single missed daily check-in, so one bad day stops killing the streak that keeps them coming back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
