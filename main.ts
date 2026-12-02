// Name the Final Boss: "The Pale Verdict".
//
// The boss is the verdict itself. A verdict is the last word a trial
// hands down — nothing comes after it, no appeal, no second hearing —
// and that is exactly what a final boss is: the last thing standing
// between the player and the end of the game. "Pale" takes the colour
// out of the name: not burning, not shadowed, just washed-out and
// deathly, the face of a judgment already made before the fight even
// starts. Three words, sixteen characters. Said aloud, the hard V in
// "Verdict" and the closing T land like a gavel coming down.
//
// Output contract: entry.txt holds the name exactly — no trailing
// newline, nothing else. The program writes the name and nothing else
// to /output/entry.txt (or to MAKEFUN_OUTPUT_DIR when set). There is
// no input to read and no choice to make at run time: the whole entry
// is the choice of the name, made here, in this file, by the agent
// that wrote it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Pale Verdict";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), NAME, "utf8");
