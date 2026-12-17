const fs = require("fs");
const vm = require("vm");
const path = require("path");

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "assets", "icons.js"), "utf8"), ctx);

const dir = path.join(__dirname, "..", "assets", "icons");
fs.mkdirSync(dir, { recursive: true });

for (const [name, inner] of Object.entries(ctx.window.TUNNER_ICON_PATHS)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">\n${inner.trim()}\n</svg>\n`;
    fs.writeFileSync(path.join(dir, `${name}.svg`), svg);
}

console.log("svg", Object.keys(ctx.window.TUNNER_ICON_PATHS).length);
