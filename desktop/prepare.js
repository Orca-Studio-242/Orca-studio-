// Collects the built web app into ../dist-server for packaging.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const out = path.join(root, "dist-server");
fs.rmSync(out, { recursive: true, force: true });
const copy = (from, to) => fs.cpSync(path.join(root, from), path.join(out, to), { recursive: true });
copy(".next/standalone", "");
copy(".next/static", ".next/static");
copy("public", "public");
copy("src/backend", "src/backend");
