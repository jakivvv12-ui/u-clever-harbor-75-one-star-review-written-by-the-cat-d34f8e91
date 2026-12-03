import fs from "node:fs";
import path from "node:path";

const text = "One star: he bought a chair and desk, then worked from my sunbeam while I attended every call from his keyboard.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (text.length < 1 || text.length > 130) {
  throw new Error("entry text out of range");
}

fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "entry.txt"), text);
