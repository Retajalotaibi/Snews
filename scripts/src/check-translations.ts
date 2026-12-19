// Fails if any English sentence the API can send has no Arabic translation.
// Run: pnpm --filter @workspace/scripts run check:translations
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const serverSrc = path.join(root, "artifacts/api-server/src");

// Files whose English sentences are sent to the browser.
const sources = [
  "services/news/analyze.ts",
  "services/market/comparison.ts",
  "services/market/overview.ts",
  "services/market-data/alpha-vantage.ts",
];

// A runtime import keeps this package's tsconfig (rootDir: src) out of the server's sources.
const { hasTranslation } = (await import(
  pathToFileURL(path.join(serverSrc, "lib/i18n.ts")).href
)) as { hasTranslation: (text: string) => boolean };

const sentence = /"([A-Z][^"\n]*\.)"/g; // a double-quoted string that starts with a capital and ends with "."
const notUserFacing = /configured|returned|failed|unavailable/;
const extra = [
  "Alpha Vantage · GLD proxy",
  "Alpha Vantage · SPY proxy",
  "Alpha Vantage · USO proxy",
  "Low",
  "Moderate",
  "Elevated",
  "High",
];

const found = new Set(extra);
for (const file of sources) {
  const text = fs.readFileSync(path.join(serverSrc, file), "utf8");
  for (const match of text.matchAll(sentence)) {
    if (!notUserFacing.test(match[1])) found.add(match[1]);
  }
}

const missing = [...found].filter((text) => !hasTranslation(text));
console.log(`Checked ${found.size} strings, ${missing.length} missing an Arabic translation.`);
for (const text of missing) console.log(`  - ${text}`);
process.exit(missing.length ? 1 : 0);
