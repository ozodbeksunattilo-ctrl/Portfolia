// Injects server-rendered HTML into dist/index.html after `vite build`.
// The browser bundle then mounts over it as usual (createRoot replaces the markup).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distHtml = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const appHtml = render();

const template = fs.readFileSync(distHtml, "utf8");
if (!template.includes('<div id="root"></div>')) {
  throw new Error("prerender: <div id=\"root\"></div> not found in dist/index.html");
}
fs.writeFileSync(distHtml, template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`));
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: injected ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`);
