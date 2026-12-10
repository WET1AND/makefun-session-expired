import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Your session has expired, along with the forty minutes of work you had not saved yet.";

if (sentence.length > 240) throw new Error("entry too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
console.log(sentence);
