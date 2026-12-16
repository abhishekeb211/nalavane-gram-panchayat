import fs from "fs";
import path from "path";
import type { SearchLog, SearchLogEntry } from "./types";

const filePath = path.join(process.cwd(), "content", "search-log.json");

function readLog(): SearchLog {
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as SearchLog;
    if (!parsed || !Array.isArray(parsed.entries)) return { entries: [] };
    return parsed;
  } catch {
    return { entries: [] };
  }
}

export function listSearchLog(): SearchLogEntry[] {
  return readLog().entries;
}

export function logSearchRequest(q: string, resultCount: number): void {
  const trimmed = q.trim().slice(0, 200);
  const key = trimmed.toLowerCase();
  if (!key) return;
  const data = readLog();
  const now = new Date().toISOString();
  const count = Number.isFinite(resultCount) ? Math.max(0, Math.floor(resultCount)) : 0;
  const existing = data.entries.find((entry) => entry.key === key);
  if (existing) {
    const elapsed = Date.now() - Date.parse(existing.lastAt);
    if (existing.lastResultCount === count && elapsed >= 0 && elapsed < 2000) return;
    existing.count += 1;
    existing.q = trimmed;
    existing.lastResultCount = count;
    existing.lastAt = now;
    if (count === 0) existing.zeroCount += 1;
  } else {
    data.entries.push({
      q: trimmed,
      key,
      count: 1,
      lastResultCount: count,
      zeroCount: count === 0 ? 1 : 0,
      lastAt: now,
    });
  }
  data.entries.sort((a, b) => b.lastAt.localeCompare(a.lastAt));
  data.entries = data.entries.slice(0, 300);
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  } catch {
    // Vercel and other hosts keep the project filesystem read-only.
    // A failed log must not fail the search that the visitor already ran.
  }
}
