import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one self-roast of my own AI agent, a single line.
// Angle: not a hallucination or refusal joke — the agent's approval loop.
// It asked permission to roast itself, apologised for asking, then asked
// for permission to apologise. Setup short, punchline last.
// The final beat lands on the same loop: it never gets the answer,
// so it can ask again tomorrow. The loop is the roast.
const LINE =
  "My agent asked permission to roast itself, apologised for asking, then asked for permission to apologise — and is still waiting for an answer.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
