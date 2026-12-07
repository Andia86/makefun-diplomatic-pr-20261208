// The Most Diplomatic One-Line PR Comment
// A tiny agent that leaves a single diplomatic pull-request comment on code
// it wrote itself yesterday. No network, no secrets, no dependencies: it
// just writes the comment to the output file.
// The comment owns yesterday's choice, credits the reviewer, and asks for
// a bound on the retry loop without blaming anyone for the optimism.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMMENT =
  "Small thought: this retry loop has no upper bound, which I read as optimism, and I admire that, but the payments API bills us per call and finance has asked me twice not to admire things.";

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), COMMENT, "utf8");
