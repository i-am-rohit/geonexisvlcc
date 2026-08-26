#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");
let failed = 0;

function ok(msg) { console.log("  ok  ", msg); }
function fail(msg) { console.error(" FAIL ", msg); failed++; }

const jsFiles = [
  "server.js",
  "public/js/assets.js",
  "public/js/audio.js",
  "public/js/scenes.js",
  "public/js/phone3d.js",
  "public/js/engine.js",
  "public/js/world3d.js",
];

for (const rel of jsFiles) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) { fail("missing " + rel); continue; }
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
    ok("syntax " + rel);
  } catch (e) {
    fail("syntax " + rel + "\n" + (e.stderr || e.message));
  }
}

const required = [
  "public/index.html",
  "public/css/presentation.css",
  "public/css/cinematic.css",
  "public/vendor/three.module.min.js",
  "public/images/amit-portrait.webp",
  "public/images/amit-field-phone.webp",
  "public/images/amit-retailer-meeting.webp",
  "public/images/retail-storefront-aura.webp",
  "public/images/asm-manager-dashboard.webp",
  "public/images/hero-atmosphere.webp",
  "public/images/vlcc-logo.png",
  "public/audio/background.mp3",
];

for (const rel of required) {
  const file = path.join(root, rel);
  if (fs.existsSync(file)) ok("asset " + rel);
  else fail("missing " + rel);
}

const scenes = fs.readFileSync(path.join(publicDir, "js/scenes.js"), "utf8");
const count = [...scenes.matchAll(/\{id:'([^']+)'/g)].length;
if (count === 36) ok("36 scenes preserved");
else fail("expected 36 scenes, found " + count);

if (failed) {
  console.error("\nBuild check failed:", failed);
  process.exit(1);
}
console.log("\nProduction check passed.");
