#!/usr/bin/env node
/**
 * Netlify UI is set to publish dist/client. Nitro's Netlify preset writes
 * static files to dist. Copy that folder so either publish path works.
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const root = process.cwd();
const dist = join(root, "dist");
const client = join(root, "dist/client");
const vercelStatic = join(root, ".vercel/output/static");

const source = existsSync(dist) ? dist : existsSync(vercelStatic) ? vercelStatic : "";
if (!source) {
  console.error("[publish-client] no dist or .vercel/output/static — nothing to publish");
  process.exit(1);
}

const staging = join(tmpdir(), `de-reiger-client-${Date.now()}`);
rmSync(staging, { recursive: true, force: true });
cpSync(source, staging, {
  recursive: true,
  filter: (src) => src !== client && !src.startsWith(client + "/"),
});
rmSync(client, { recursive: true, force: true });
mkdirSync(client, { recursive: true });
cpSync(staging, client, { recursive: true });
rmSync(staging, { recursive: true, force: true });

const redirects = "/* /.netlify/functions/server 200\n";
if (existsSync(dist)) writeFileSync(join(dist, "_redirects"), redirects);
if (existsSync(client)) writeFileSync(join(client, "_redirects"), redirects);
console.log(`[publish-client] ${source} → dist/client`);
