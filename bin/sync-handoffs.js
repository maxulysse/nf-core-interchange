#!/usr/bin/env node
// Rewrites index.html's handoffs/*.js script lines from the files in handoffs/, in name order. Run from the repo root.
const fs = require("fs");
const tags = fs
  .readdirSync("handoffs")
  .filter((f) => f.endsWith(".js"))
  .map((f) => f.slice(0, -".js".length))
  .sort()
  .map((f) => `  <script src="handoffs/${f}.js"></script>\n`)
  .join("");
const html = fs.readFileSync("index.html", "utf8");
fs.writeFileSync(
  "index.html",
  html.replace(
    /(  <script src="handoffs\.js"><\/script>\n)(  <script src="handoffs\/[^"]+"><\/script>\n)*/,
    `$1${tags}`,
  ),
);
