const fs = require("node:fs");
const path = require("node:path");

const source = path.resolve(__dirname, "../../web/dist");
const destination = path.resolve(__dirname, "../web-dist");

if (!fs.existsSync(path.join(source, "index.html"))) {
  console.error("Web build not found. Run the Web build before packaging Desktop.");
  process.exit(1);
}

fs.rmSync(destination, { recursive: true, force: true });
fs.cpSync(source, destination, { recursive: true });
console.log(`Copied Web build from ${source} to ${destination}`);
