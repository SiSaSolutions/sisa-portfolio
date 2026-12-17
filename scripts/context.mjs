// Resolve only matching files and their immediate static imports. No saved index.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, posix } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

process.chdir(dirname(fileURLToPath(import.meta.url)) + "/..");
const query = process.argv.slice(2).join(" ").trim().toLowerCase();
if (!query) {
  console.error("Usage: node scripts/context.mjs <path fragment>");
  process.exit(2);
}
const paths = execFileSync("git", ["ls-files", "-co", "--exclude-standard", "-z"],
  { encoding: "utf8" }).split("\0");
const files = new Set(paths.filter(p =>
  /^(app|components|data|lib|types)\/.*\.(tsx?|css)$/.test(p) && existsSync(p)
).sort());
const matches = [...files].filter(p => p.toLowerCase().includes(query));
if (!matches.length) {
  console.error("No matching path. Search for the relevant symbol or route.");
  process.exit(1);
}
if (matches.length > 10) {
  console.log(matches.join("\n"), "\nNarrow the query for imports.");
  process.exit(0);
}
for (const path of matches) {
  console.log(path);
  if (path.endsWith(".css")) continue;
  const imports = ts.preProcessFile(readFileSync(path, "utf8")).importedFiles;
  for (const { fileName } of imports) {
    if (!fileName.startsWith("@/") && !fileName.startsWith(".")) continue;
    const base = fileName.startsWith("@/") ? fileName.slice(2)
      : posix.join(posix.dirname(path), fileName);
    const resolved = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"]
      .map(ext => base + ext).find(candidate => files.has(candidate));
    console.log("  ->", resolved ?? fileName + " (unresolved)");
  }
}
