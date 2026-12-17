// Agent efficiency metrics from local Claude Code session logs and git history.
//   node scripts/agent-metrics.mjs [--last N]   token use and exploration per session
//   node scripts/agent-metrics.mjs --rework [N] share of recent commits that fix recent work
// Reads only local files. Prints a table; stores nothing.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i < 0 ? null : Number(args[i + 1]) || def;
};

if (opt("--rework", 30) !== null) rework(opt("--rework", 30));
else sessions(opt("--last", 10) ?? 10);

function sessions(last) {
  const dir = join(homedir(), ".claude/projects", root.replace(/[^\w]/g, "-"));
  if (!existsSync(dir)) return console.error("No session logs at", dir);
  const logs = readdirSync(dir).filter(f => f.endsWith(".jsonl"))
    .map(f => ({ f, t: statSync(join(dir, f)).mtimeMs }))
    .sort((a, b) => b.t - a.t).slice(0, last);
  const rows = logs.map(({ f, t }) => {
    const id = f.slice(0, -6);
    const sub = join(dir, id, "subagents");
    const files = [join(dir, f), ...(existsSync(sub)
      ? readdirSync(sub).filter(s => s.endsWith(".jsonl")).map(s => join(sub, s)) : [])];
    return { id: id.slice(0, 8), date: new Date(t).toISOString().slice(0, 10), ...tally(files) };
  });
  console.table(rows);
}

function tally(files) {
  const seen = new Set(), reads = new Map();
  const r = { in: 0, cacheRead: 0, cacheWrite: 0, out: 0, explore: 0, edits: 0, rereads: 0 };
  for (const file of files) {
    for (const line of readFileSync(file, "utf8").split("\n")) {
      if (!line.includes('"assistant"')) continue;
      let m;
      try { m = JSON.parse(line).message; } catch { continue; }
      if (!m?.id || m.role !== "assistant") continue;
      const u = m.usage;
      if (u && !seen.has(m.id)) {
        seen.add(m.id);
        r.in += u.input_tokens ?? 0;
        r.cacheRead += u.cache_read_input_tokens ?? 0;
        r.cacheWrite += u.cache_creation_input_tokens ?? 0;
        r.out += u.output_tokens ?? 0;
      }
      for (const c of Array.isArray(m.content) ? m.content : []) {
        if (c.type !== "tool_use") continue;
        if (/^(Read|Grep|Glob|Bash)$/.test(c.name)) r.explore++;
        if (/^(Edit|Write|NotebookEdit)$/.test(c.name)) r.edits++;
        const p = c.name === "Read" && c.input?.file_path;
        if (p) reads.set(p, (reads.get(p) ?? 0) + 1);
      }
    }
  }
  for (const n of reads.values()) if (n > 1) r.rereads += n - 1;
  return r;
}

function rework(n) {
  const log = execFileSync("git", ["log", `-${n + 5}`, "--name-only", "--format=%x00%s"],
    { cwd: root, encoding: "utf8" }).split("\0").filter(Boolean).map(c => {
    const [subject, ...paths] = c.trim().split("\n");
    return { subject, paths: paths.filter(Boolean) };
  });
  const recent = log.slice(0, n);
  const fixes = recent.filter((c, i) => {
    if (!/^(fix|revert)\b|^Revert /i.test(c.subject)) return false;
    const prior = new Set(log.slice(i + 1, i + 6).flatMap(p => p.paths));
    return c.paths.some(p => prior.has(p));
  });
  console.log(`Rework: ${fixes.length}/${recent.length} recent commits fix files changed in the 5 before them`);
  for (const f of fixes) console.log("  ", f.subject);
}
