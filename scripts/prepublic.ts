import path from "node:path";
import { promises as fs } from "node:fs";

async function main() {
  const src = path.resolve(__dirname, "..", "data", "snapshot.json");
  const publicDir = path.resolve(__dirname, "..", "public");
  const dest = path.join(publicDir, "snapshot.json");
  await fs.mkdir(publicDir, { recursive: true });
  await fs.copyFile(src, dest);
  // eslint-disable-next-line no-console
  console.log(`prepublic: copied ${path.relative(process.cwd(), src)} → ${path.relative(process.cwd(), dest)}`);
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
