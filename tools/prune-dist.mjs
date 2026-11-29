// After `vite build`, remove starter-template images from dist/ that the
// production page never references. public/ is left untouched, so the local
// template preview (npm run dev) still has every image.
import { readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const dist = "dist";
const imgRoot = join(dist, "assets", "imgs");

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const textFiles = walk(dist).filter((f) => /\.(html|css|js|json)$/.test(f) && !f.startsWith(imgRoot));
const haystack = textFiles.map((f) => readFileSync(f, "utf8")).join("\n");

let removed = 0;
let bytes = 0;
for (const file of walk(imgRoot)) {
  const rel = relative(imgRoot, file).split(sep).join("/");
  if (!haystack.includes(rel)) {
    bytes += statSync(file).size;
    rmSync(file);
    removed += 1;
  }
}
console.log(`prune-dist: removed ${removed} unused template images (${(bytes / 1048576).toFixed(1)} MB)`);
