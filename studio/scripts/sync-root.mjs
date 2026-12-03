import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const studioDir = path.resolve(__dirname, "..");
const distDir = path.join(studioDir, "dist");
const rootDir = path.resolve(studioDir, "..");

// Remove only generated build folders in root so repo files (.git, .github, monitoring, studio, CNAME, VIVA_CHEATSHEET.md) stay untouched
for (const generatedFolder of ["assets", "media"]) {
  const target = path.join(rootDir, generatedFolder);
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

fs.cpSync(distDir, rootDir, { recursive: true });
fs.writeFileSync(path.join(rootDir, ".nojekyll"), "");
console.log("Synced studio/dist -> repo root cleanly.");
