const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const www = path.join(root, "www");

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, "assets", "icons"), { recursive: true });

for (const file of ["index.html", "style.css", "script.js", "sw.js", "manifest.webmanifest"]) {
    fs.copyFileSync(path.join(root, file), path.join(www, file));
}

fs.cpSync(path.join(root, "assets"), path.join(www, "assets"), { recursive: true });
console.log("www listo para Android");
