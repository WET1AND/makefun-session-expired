// Your Session Has Expired: The One-Line Version That Hurts
// v2 iteration: v1 ranked 3104/5390 in round 2, so this version replaces the
// generic lost-work line with a specific scene, numbers, and a final twist.
// The entry title is the sentence itself.
// Parent review: 90 minutes/43 fields + resume retype + self-created
// employment gap puts the twist in the final words, per judge brief.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Your session expired after 90 minutes and 43 fields on our 'quick apply' form; please log in again, re-upload your resume, retype your resume, and explain the employment gap we just created.";

if (sentence.length > 199) throw new Error("entry too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
console.log(sentence);
