/**
 * Saves dated proof of the design files: a list with the SHA-256 fingerprint
 * of every file. Run save-proof.bat, then email the file it makes to yourself.
 * Designs that contain another company's code are left out on purpose.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "..", "ownership-proof");
const SKIP = new Set(["shubh-patrika", "shubh-aarambh", "node_modules", ".next", ".git"]);
const files = [];
const walk = (dir) => {
  for (const n of readdirSync(dir)) {
    if (SKIP.has(n)) continue;
    const p = join(dir, n);
    statSync(p).isDirectory() ? walk(p) : files.push(p);
  }
};
for (const d of ["app", "components", "lib", "public"]) walk(join(ROOT, d));
files.sort();
const rows = files.map((f) => {
  const b = readFileSync(f);
  return `${createHash("sha256").update(b).digest("hex")}  ${statSync(f).mtime.toISOString()}  ${b.length}  ${relative(ROOT, f).replaceAll("\\", "/")}`;
});
const now = new Date();
const total = createHash("sha256").update(rows.join("\n")).digest("hex");
mkdirSync(OUT, { recursive: true });
const name = join(OUT, `ourmoment-proof-${now.toISOString().slice(0, 10)}.txt`);
writeFileSync(name, [
  "OurMoment (our-moments.in) - design file fingerprints",
  `Made on: ${now.toISOString()}`, `Files: ${files.length}`, `Fingerprint of this whole list: ${total}`, "",
  "sha256  last-changed  bytes  file", ...rows, ""].join("\n"));
console.log(`\nSaved ${files.length} files to:\n${name}\n\nNow email this file to yourself. The email date is your proof.`);
