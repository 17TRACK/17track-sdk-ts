#!/usr/bin/env node
/**
 * Compile TypeScript sources to standard Node/Bun/Deno/Edge ESM in ./dist
 * and append explicit .js specifiers to relative imports/exports (zero extra deps).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
fs.rmSync(distDir, { recursive: true, force: true });

const isWin = process.platform === "win32";
const localTsc = path.join(rootDir, "node_modules", ".bin", isWin ? "tsc.cmd" : "tsc");
if (fs.existsSync(localTsc)) {
  execFileSync(localTsc, ["-p", "tsconfig.json"], { cwd: rootDir, stdio: "inherit", shell: isWin });
} else {
  execFileSync(isWin ? "tsc.cmd" : "tsc", ["-p", "tsconfig.json"], { cwd: rootDir, stdio: "inherit", shell: isWin });
}

function resolveEsmSpecifier(fromFile, spec) {
  if (!spec.startsWith("./") && !spec.startsWith("../")) return spec;
  if (/\.(mjs|cjs|js|json)$/.test(spec)) return spec;
  const base = path.resolve(path.dirname(fromFile), spec);
  if (fs.existsSync(base) && fs.statSync(base).isDirectory() && fs.existsSync(path.join(base, "index.js"))) {
    return `${spec.replace(/\/+$/, "")}/index.js`;
  }
  return `${spec}.js`;
}

function patchDir(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      patchDir(full);
    } else if (ent.name.endsWith(".js") || ent.name.endsWith(".d.ts")) {
      const original = fs.readFileSync(full, "utf8");
      const updated = original
        .replace(/(from\s+["'])(\.{1,2}\/[^"']+)(["'])/g, (_, pre, spec, post) => `${pre}${resolveEsmSpecifier(full, spec)}${post}`)
        .replace(/(import\s+["'])(\.{1,2}\/[^"']+)(["'])/g, (_, pre, spec, post) => `${pre}${resolveEsmSpecifier(full, spec)}${post}`);
      if (updated !== original) {
        fs.writeFileSync(full, updated, "utf8");
      }
    }
  }
}

patchDir(distDir);
console.log("Built @17track/sdk ESM output in ./dist");
