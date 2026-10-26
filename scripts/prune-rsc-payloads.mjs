// Workers static assets caps a deployment's file count, and Next writes ~9 RSC
// payload files per page next to its index.html. Country and city prayer pages
// link to each other with plain <a>, so nothing ever fetches theirs; dropping
// them takes the export from ~25,000 files to ~6,000.
import { readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const out = new URL("../out/", import.meta.url).pathname;
let removed = 0;

for (const locale of readdirSync(out, { withFileTypes: true })) {
  if (!locale.isDirectory()) continue;
  const prayerTimes = join(out, locale.name, "prayer-times");
  let entries;
  try {
    entries = readdirSync(prayerTimes, { withFileTypes: true, recursive: true });
  } catch {
    continue;
  }
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.startsWith("__next") || !entry.name.endsWith(".txt")) continue;
    if (entry.parentPath === prayerTimes) continue;
    rmSync(join(entry.parentPath, entry.name));
    removed++;
  }
}

console.log(`Removed ${removed} RSC payload files from prayer time pages`);
