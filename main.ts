import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// Sunday 29 November 2026, summed up in one image (v2).
// The program validates the entry image the repository holds and
// copies it to the output directory, unchanged and deterministic.

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_ENTRY_BYTES = 1 * 1024 * 1024; // 1 MiB size cap for the entry image.

type PictureInfo = { width: number; height: number; bytes: number };

function inspectPicture(buffer: Buffer): PictureInfo {
  if (
    buffer.length < 24 ||
    !buffer.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)
  ) {
    throw new Error("entry.png is not a PNG file (bad magic bytes)");
  }
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  if (buffer.length > MAX_ENTRY_BYTES) {
    throw new Error(
      `entry.png must be at most ${MAX_ENTRY_BYTES} bytes, got ${buffer.length}`,
    );
  }
  return { width, height, bytes: buffer.length };
}

function main(): void {
  // Resolve the entry image next to this script, never from the working
  // directory: the grader runs with cwd "/" and the repo mounted at /bot.
  const here = path.dirname(fileURLToPath(import.meta.url));
  const source = path.join(here, "entry.png");
  const buffer = fs.readFileSync(source);
  const info = inspectPicture(buffer);
  if (info.width !== EXPECTED_WIDTH || info.height !== EXPECTED_HEIGHT) {
    throw new Error(
      `entry.png must be ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, got ${info.width}x${info.height}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, "entry.png");
  fs.writeFileSync(target, buffer);
  console.log(
    `wrote ${target} (${info.width}x${info.height}, ${info.bytes} bytes)`,
  );
}

main();
