import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Creative idea: the plant speaks in first person, calm but cutting.
// The joke lands in two beats — watering treated as a rare public performance
// ("like a rumor", only when guests are coming), then the dim corner versus
// the owner's surprise that it is not thriving. Water, light and neglect are
// all named honestly, in one tight sentence with no wasted words.
const ENTRY: string = "You water me like a rumor — occasionally, dramatically, and only when guests are coming — then park me in this dim corner and act surprised I am not thriving.";

// Guard: self-check the entry before writing it out, so a bad entry
// can never be submitted silently. Fails fast with exit code 1.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r") ||
  ENTRY.trim().length === 0
) {
  console.error("entry failed gate: must be 1-199 chars, single line, non-blank");
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
