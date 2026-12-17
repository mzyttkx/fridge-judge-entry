// What Your Smart Fridge Judges You For at 2 AM
// One sentence, <=180 chars in /output/entry.txt (gate counts the file).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 180;
const line =
  "Group chat: 2 AM, fourth opening, and he's back in my cold glow, barefoot, " +
  "negotiating with the cheesecake like it might finally say yes.";

const required = ["2 AM", "fourth opening", "cold glow", "cheesecake"];
for (const token of required) {
  if (!line.includes(token)) throw new Error(`line missing premise detail: ${token}`);
}
const n = [...line].length;
if (n === 0 || n + 1 > LIMIT) throw new Error(`line is ${n} chars + newline (limit ${LIMIT})`);
if (/[\r\n]/.test(line)) throw new Error("single sentence, single line required");
if (!line.endsWith(".")) throw new Error("sentence must end with a period");
if ((line.match(/\./g) ?? []).length !== 1) throw new Error("exactly one sentence required");
if (!line.endsWith("finally say yes.")) throw new Error("punchline must land in the final words");

const dir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), line + "\n", "utf8");
}
console.log(line);
