import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const TARGET_DIR = join(process.cwd(), "src", "data");
const PATTERN = /TODO\((ADD|VERIFY)\):([^\n]*)/g;

interface Finding {
  file: string;
  line: number;
  kind: string;
  detail: string;
}

function walk(dir: string): string[] {
  let files: string[] = [];
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return files;
  }
  for (const entry of entries) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      files = files.concat(walk(full));
    } else if (/\.(ts|tsx|md|json)$/.test(entry)) {
      files.push(full);
    }
  }
  return files;
}

const findings: Finding[] = [];

for (const filePath of walk(TARGET_DIR)) {
  const content = readFileSync(filePath, "utf8");
  const lines = content.split("\n");
  lines.forEach((lineText, idx) => {
    PATTERN.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = PATTERN.exec(lineText)) !== null) {
      findings.push({
        file: relative(process.cwd(), filePath),
        line: idx + 1,
        kind: match[1],
        detail: match[2].trim(),
      });
    }
  });
}

if (findings.length === 0) {
  console.log("No TODO(ADD|VERIFY) placeholders found in src/data/**.");
  process.exit(0);
}

const colFile = Math.max(4, ...findings.map((f) => `${f.file}:${f.line}`.length));
const colKind = Math.max(4, ...findings.map((f) => f.kind.length));

const header = `${"FILE".padEnd(colFile)}  ${"TYPE".padEnd(colKind)}  DETAIL`;
const divider = `${"-".repeat(colFile)}  ${"-".repeat(colKind)}  ${"-".repeat(32)}`;

console.log(header);
console.log(divider);
for (const f of findings) {
  const loc = `${f.file}:${f.line}`.padEnd(colFile);
  const kind = f.kind.padEnd(colKind);
  console.log(`${loc}  ${kind}  ${f.detail}`);
}
console.log(`\nTotal: ${findings.length} placeholder(s) in src/data/**`);
