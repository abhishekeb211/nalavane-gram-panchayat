import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();

function loadTs(rel, exportName) {
  const code = fs.readFileSync(path.join(root, rel), "utf8");
  const { outputText } = ts.transpileModule(code, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const mod = { exports: {} };
  new Function("exports", "module", outputText)(mod.exports, mod);
  return mod.exports[exportName];
}

function flatten(obj, prefix = "") {
  const out = [];
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) out.push(...flatten(v, key));
    else out.push(key);
  }
  return out;
}

const mrKeys = new Set(flatten(loadTs("src/i18n/dictionaries/mr.ts", "mr")));
const enKeys = new Set(flatten(loadTs("src/i18n/dictionaries/en.ts", "en")));
const missing = [...mrKeys].filter((k) => !enKeys.has(k));
const extra = [...enKeys].filter((k) => !mrKeys.has(k));

if (missing.length || extra.length) {
  console.error("Dictionary mismatch!", { missing, extra });
  process.exit(1);
}
console.log(`OK    Dictionary parity: ${mrKeys.size} keys match between mr.ts and en.ts`);

// Verify live JSONs & exclusions
const liveDir = path.join(root, "src", "data", "live");
const files = fs.readdirSync(liveDir).filter((f) => f.endsWith(".json"));
const errs = [];

function checkMediaRefs(val, file) {
  if (typeof val === "string" && val.startsWith("/media/")) {
    const disk = path.join(root, "public", val);
    if (!fs.existsSync(disk)) errs.push(`${file} missing media: ${val}`);
  } else if (Array.isArray(val)) {
    val.forEach((x) => checkMediaRefs(x, file));
  } else if (val && typeof val === "object") {
    if ("mr" in val && "en" in val && Object.keys(val).length <= 2) {
      if (!val.mr?.trim() && val.en?.trim()) errs.push(`${file} has EN without MR: ${val.en}`);
      return;
    }
    Object.values(val).forEach((x) => checkMediaRefs(x, file));
  }
}

for (const f of files) {
  const txt = fs.readFileSync(path.join(liveDir, f), "utf8");
  for (const banned of [/\bnews-resignation-2023\b/i, /\brecord-2023\b/i, /punediary/i, /DPU Ph\.D\./i, /\bTAVI\b/]) {
    if (banned.test(txt)) {
      errs.push(`${f} contains excluded pattern: ${banned}`);
    }
  }
  checkMediaRefs(JSON.parse(txt), f);
}

if (errs.length) {
  console.error("Live data checks failed:", errs);
  process.exit(1);
}
console.log(`OK    All ${files.length} src/data/live/*.json files valid (0 exclusions, 0 missing media)`);
