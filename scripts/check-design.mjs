#!/usr/bin/env node
// Flags SKILL.md design rule violations in the files or folders passed as
// arguments. A line containing "design-allow" is exempt.
// Usage: npm run check:design -- src/components/navbar.tsx src/app
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const EXTENSIONS = new Set([".ts", ".tsx", ".css"]);

const RULES = [
  { name: "gradient", re: /gradient/i },
  { name: "lucide icon", re: /lucide-react/ },
  { name: "arbitrary text size", re: /text-\[/ },
  { name: "arbitrary radius", re: /rounded-\[/ },
  { name: "literal font-size", re: /font-size:\s*\d/ },
  { name: "italic", re: /\bitalic\b/ },
  { name: "ultra bold", re: /font-black|font-extrabold|font-weight:\s*(800|900)/ },
  {
    name: "banned font",
    re: /\b(Inter|Space_Grotesk|Roboto|Arial|Helvetica|Open Sans)\b/,
  },
  {
    name: "off scale spacing",
    re: /(?<![\w-])-?(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-(1\.5|2\.5|3\.5|5|7|9|11|14|28|32|36|40|44|48|52|56|60|64|72|80|96|px|\[)/,
  },
  { name: "default easing class", re: /\bease-(in|out|in-out|linear)\b/ },
  { name: "default easing (motion)", re: /["'](easeOut|easeIn|easeInOut|linear)["']/ },
  {
    name: "default easing (css)",
    re: /(transition|animation):[^;]*(?<![\w-])(ease|ease-in|ease-out|ease-in-out|linear)(?![\w-])/,
    cssOnly: true,
  },
  { name: "scroll listener", re: /addEventListener\(\s*["']scroll/ },
];

const DASH = { name: "dash in copy", re: /—/ };
const COMMENT = /^\s*(\/\/|\*|\/\*)/;

function collect(path, out) {
  const stat = statSync(path);
  if (stat.isDirectory()) {
    for (const entry of readdirSync(path)) collect(join(path, entry), out);
  } else if (EXTENSIONS.has(extname(path))) {
    out.push(path);
  }
  return out;
}

const targets = process.argv.slice(2);
if (targets.length === 0) {
  console.error("Pass at least one file or folder.");
  process.exit(2);
}

const files = targets.flatMap((t) => collect(t, []));
const problems = [];

for (const file of files) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  const isCss = extname(file) === ".css";
  lines.forEach((line, i) => {
    if (line.includes("design-allow")) return;
    for (const rule of RULES) {
      if (rule.cssOnly && !isCss) continue;
      if (rule.re.test(line)) problems.push(`${file}:${i + 1} ${rule.name}`);
    }
    if (!COMMENT.test(line) && DASH.re.test(line)) {
      problems.push(`${file}:${i + 1} ${DASH.name}`);
    }
  });
}

if (problems.length) {
  console.log(problems.join("\n"));
  console.log(`\n${problems.length} problem(s) in ${files.length} file(s).`);
  process.exit(1);
}
console.log(`Clean: ${files.length} file(s).`);
