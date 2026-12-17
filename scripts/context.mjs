// On-demand repo context: path lookup with imports and importers, changed-file
// risk tiers, and a stale-pointer check for agent docs. No saved index.
//   node scripts/context.mjs <path fragment>
//   node scripts/context.mjs --changed [base]
//   node scripts/context.mjs --check
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, posix } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// Per-project settings. Adjust these when reusing the script elsewhere.
export const SOURCE = /^(app|components|data|lib|types|scripts)\/.*\.(m?[jt]sx?|css)$/;
export const ALIAS = "@/";
export const DOCS = ["AGENTS.md", "CLAUDE.md", "docs/decisions.md"];
export const TIERS = [
  ["high", /^(app\/api\/|next\.config\.|\.env|package(-lock)?\.json$|lib\/(validation|origin|client-ip|rate-limit|turnstile|email|slack)\.ts$)/],
  ["medium", /^(components\/|app\/|scripts\/|lib\/|types\/)/],
  ["low", /./],
];
const EXTS = ["", ".ts", ".tsx", ".mjs", ".js", "/index.ts", "/index.tsx"];
const isTest = p => /(__tests__\/|\.test\.)/.test(p);

const root = dirname(fileURLToPath(import.meta.url)) + "/..";
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" });

export function listFiles() {
  return git("ls-files", "-co", "--exclude-standard", "-z").split("\0")
    .filter(p => p && existsSync(`${root}/${p}`));
}

export function sourceFiles(all = listFiles()) {
  return new Set(all.filter(p => SOURCE.test(p)).sort());
}

export function importsOf(path, files, read = p => readFileSync(`${root}/${p}`, "utf8")) {
  if (path.endsWith(".css")) return [];
  return ts.preProcessFile(read(path)).importedFiles.map(({ fileName }) => {
    if (!fileName.startsWith(ALIAS) && !fileName.startsWith(".")) return null;
    const base = fileName.startsWith(ALIAS) ? fileName.slice(ALIAS.length)
      : posix.join(posix.dirname(path), fileName);
    return EXTS.map(ext => base + ext).find(c => files.has(c)) ?? `${fileName} (unresolved)`;
  }).filter(Boolean);
}

export function graph(files = sourceFiles(), read) {
  const fwd = new Map(), rev = new Map();
  for (const f of files) {
    const deps = importsOf(f, files, read);
    fwd.set(f, deps);
    for (const d of deps) rev.set(d, [...(rev.get(d) ?? []), f]);
  }
  return { fwd, rev };
}

export const tierOf = p => TIERS.find(([, re]) => re.test(p))[0];

// Tests that reach `path` through importers, transitively.
export function testsFor(path, rev) {
  const seen = new Set([path]), queue = [path], tests = new Set();
  while (queue.length) {
    for (const r of rev.get(queue.shift()) ?? []) {
      if (seen.has(r)) continue;
      seen.add(r);
      if (isTest(r)) tests.add(r); else queue.push(r);
    }
  }
  return [...tests].sort();
}

// Backticked repo paths and `npm run x` / `npm test` in docs that no longer exist.
export function stalePointers(text, all, scripts) {
  const stale = [];
  for (const [, token] of text.matchAll(/`([^`\s]+)`/g)) {
    const path = token.replace(/^\/|\/$/g, "").replace(/:\d+$/, "");
    if (!/^[\w.-]+(\/[\w.[\]-]+)*\.\w+$|^[\w.-]+\/([\w.[\]-]+\/?)*$/.test(token)) continue;
    if (/^(https?:|@|\.context)/.test(token) || path.startsWith("node_modules")) continue;
    const hit = token.includes("/")
      ? all.some(f => f === path || f.startsWith(path + "/"))
      : all.some(f => f === path || f.endsWith("/" + path));
    if (!hit) stale.push(`path ${token}`);
  }
  for (const [, name] of text.matchAll(/`npm (?:run )?([\w:-]+)/g)) {
    if (!["install", "ci", "run"].includes(name) && !(name in scripts)) stale.push(`script ${name}`);
  }
  return [...new Set(stale)];
}

function lookup(query) {
  const files = sourceFiles(), { fwd, rev } = graph(files);
  const matches = [...files].filter(p => p.toLowerCase().includes(query));
  if (!matches.length) return fail("No matching path. Search for the relevant symbol or route.");
  if (matches.length > 10) return console.log(matches.join("\n"), "\nNarrow the query.");
  for (const p of matches) {
    console.log(`${p}  [${tierOf(p)}]`);
    for (const d of fwd.get(p)) console.log("  ->", d);
    for (const r of rev.get(p) ?? []) console.log("  <-", r);
    for (const t of testsFor(p, rev)) console.log("  test", t);
  }
}

function changed(base) {
  base ??= git("merge-base", "HEAD", "main").trim();
  const paths = new Set([
    ...git("diff", "--name-only", base).split("\n"),
    ...git("ls-files", "-o", "--exclude-standard").split("\n"),
  ].filter(Boolean));
  if (!paths.size) return console.log("No changes against", base.slice(0, 7));
  const { rev } = graph();
  const tests = new Set();
  let top = "low";
  for (const p of [...paths].sort()) {
    const tier = tierOf(p);
    if (tier === "high" || (tier === "medium" && top === "low")) top = tier;
    console.log(`${tier.padEnd(6)} ${p}${existsSync(`${root}/${p}`) ? "" : " (deleted)"}`);
    for (const r of rev.get(p) ?? []) if (!isTest(r)) console.log("         <-", r);
    for (const t of isTest(p) ? [p] : testsFor(p, rev)) tests.add(t);
  }
  console.log(`\nTier: ${top}`);
  console.log(tests.size ? `Tests: ${[...tests].join(" ")}` : "Tests: none reach these files");
}

function check() {
  const all = listFiles();
  const { scripts } = JSON.parse(readFileSync(`${root}/package.json`, "utf8"));
  let bad = 0;
  for (const doc of DOCS.filter(d => existsSync(`${root}/${d}`))) {
    for (const s of stalePointers(readFileSync(`${root}/${doc}`, "utf8"), all, scripts)) {
      console.error(`${doc}: stale ${s}`);
      bad++;
    }
  }
  if (bad) process.exit(1);
}

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [flag, ...rest] = process.argv.slice(2);
  if (flag === "--check") check();
  else if (flag === "--changed") changed(rest[0]);
  else if (flag) lookup([flag, ...rest].join(" ").trim().toLowerCase());
  else {
    console.error("Usage: node scripts/context.mjs <path fragment> | --changed [base] | --check");
    process.exit(2);
  }
}
