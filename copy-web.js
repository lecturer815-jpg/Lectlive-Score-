const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const root = path.join(__dirname, "..");
const src = path.join(root, "src");
const dest = path.join(root, "www");

async function build() {
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  for (const file of fs.readdirSync(src)) {
    if (file !== "app.js") fs.copyFileSync(path.join(src, file), path.join(dest, file));
  }
  await esbuild.build({
    entryPoints: [path.join(src, "app.js")],
    bundle: true,
    platform: "browser",
    target: ["es2020"],
    outfile: path.join(dest, "app.js"),
    sourcemap: false
  });
  console.log("Web app and Capacitor notification bridge copied to www/");
}

build().catch(error => { console.error(error); process.exit(1); });
