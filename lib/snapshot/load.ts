import path from "node:path";
import { promises as fs } from "node:fs";
import { SnapshotSchema, type Snapshot } from "./types";

let cached: Snapshot | null = null;

export async function loadSnapshot(): Promise<Snapshot> {
  if (cached) return cached;
  const file = path.join(process.cwd(), "data", "snapshot.json");
  const raw = await fs.readFile(file, "utf8");
  const parsed = SnapshotSchema.parse(JSON.parse(raw));
  cached = parsed;
  return parsed;
}
