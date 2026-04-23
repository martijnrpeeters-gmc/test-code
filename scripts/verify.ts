import path from "node:path";
import { SnapshotSchema, type Snapshot } from "@/lib/snapshot/types";
import { DATA_DIR, readJsonOrNull } from "./lib/io";
import { log } from "./lib/log";

async function main() {
  const file = path.join(DATA_DIR, "snapshot.json");
  const raw = await readJsonOrNull<unknown>(file);
  if (!raw) {
    log.err(`Snapshot not found at ${file}. Run \`pnpm refresh\` first.`);
    process.exit(1);
  }

  const parsed = SnapshotSchema.safeParse(raw);
  if (!parsed.success) {
    log.err("Snapshot failed Zod schema validation:");
    log.dim(JSON.stringify(parsed.error.format(), null, 2));
    process.exit(1);
  }
  const snap: Snapshot = parsed.data;

  let failures = 0;
  for (const sec of snap.sectors) {
    if (sec.score !== null) {
      if (Number.isNaN(sec.score)) {
        log.err(`Sector ${sec.name} has NaN score`);
        failures++;
      }
      if (sec.score < 0 || sec.score > 100) {
        log.err(`Sector ${sec.name} score ${sec.score} is out of [0,100]`);
        failures++;
      }
    }
    const valued = sec.indicators.filter((i) => i.value !== null);
    if (valued.length === 0) {
      log.err(`Sector ${sec.name} has zero valued indicators`);
      failures++;
    } else {
      log.ok(
        `${sec.name.padEnd(38)} ${valued.length}/${sec.indicators.length} indicators valued, score=${sec.score ?? "—"}`,
      );
    }
  }

  if (snap.overall.score !== null) {
    if (snap.overall.score < 0 || snap.overall.score > 100) {
      log.err(`Overall score ${snap.overall.score} out of [0,100]`);
      failures++;
    }
  }

  if (failures === 0) {
    log.ok(`Snapshot OK · overall ${snap.overall.score ?? "—"} (${snap.overall.confidence})`);
    process.exit(0);
  } else {
    log.err(`${failures} verification failure(s)`);
    process.exit(1);
  }
}

main().catch((err) => {
  log.err(err.stack ?? String(err));
  process.exit(1);
});
