// Shared setup for node:test. lifecycle.js requires 'archiver' at load time; run with
// NODE_PATH pointing at a directory that provides it (or a stub) — unit tests never zip.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
export const require_ = createRequire(import.meta.url);
export function tmpWorkspace() {
  const ws = fs.mkdtempSync(path.join(os.tmpdir(), 'pw-node-'));
  process.env.PLUGIN_IDE_WORKSPACE = ws;
  return ws;
}
