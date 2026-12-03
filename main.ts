import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke: HR answers a raise request with a mindfulness app,
// so the punchline lands on calmly accepting being underpaid.
const joke =
  "I asked HR for a raise and they gave me a mindfulness app, so now I calmly accept being underpaid.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
