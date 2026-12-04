// u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
// Writes one-line patch note for Planet Earth v2.0 to /output/entry.txt

import { writeFileSync, mkdirSync } from "fs";

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

const entry = "Feature: Weekend now deploys Friday 5pm, rolls back Sunday 11pm. Rollback reason: 'Monday exists'.";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, entry, "utf-8");
  console.log("Entry written to", outputFile);
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}