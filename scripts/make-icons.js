const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const outDir = path.join(__dirname, "..", "assets", "icons");
fs.mkdirSync(outDir, { recursive: true });

function crc32(buf) {
    let c = ~0;
    for (let i = 0; i < buf.length; i++) {
        c ^= buf[i];
        for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
    return ~c >>> 0;
}

function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([len, typeBuf, data, crc]);
}

function distSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const l2 = dx * dx + dy * dy || 1;
    let t = ((px - x1) * dx + (py - y1) * dy) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function forkDistance(x, y, s) {
    const cx = s * 0.5;
    const cy = s * 0.46;
    const radius = s * 0.125;
    let best = Infinity;
    const steps = 18;
    for (let i = 0; i < steps; i++) {
        const a0 = Math.PI * (i / steps);
        const a1 = Math.PI * ((i + 1) / steps);
        best = Math.min(
            best,
            distSegment(
                x, y,
                cx + Math.cos(a0) * radius,
                cy + Math.sin(a0) * radius,
                cx + Math.cos(a1) * radius,
                cy + Math.sin(a1) * radius
            )
        );
    }
    best = Math.min(best, distSegment(x, y, cx + radius, cy, cx + radius, cy - s * 0.24));
    best = Math.min(best, distSegment(x, y, cx - radius, cy, cx - radius, cy - s * 0.24));
    best = Math.min(best, distSegment(x, y, cx, cy + radius, cx, cy + radius + s * 0.2));
    return best;
}

function roundRectDistance(x, y, s, margin, radius) {
    const left = margin;
    const top = margin;
    const right = s - margin;
    const bottom = s - margin;
    const cx = Math.max(left + radius, Math.min(x, right - radius));
    const cy = Math.max(top + radius, Math.min(y, bottom - radius));
    const dx = x - Math.max(left, Math.min(x, right));
    const dy = y - Math.max(top, Math.min(y, bottom));
    const inside = x > left + radius && x < right - radius && y > top + radius && y < bottom - radius
        || (x > left && x < right && y > top && y < bottom && Math.hypot(x - cx, y - cy) <= radius + 0.01);
    const distOutside = Math.hypot(
        x - Math.max(left + radius, Math.min(x, right - radius)),
        y - Math.max(top + radius, Math.min(y, bottom - radius))
    ) - radius;
    if (x >= left && x <= right && y >= top && y <= bottom) {
        const dxEdge = Math.min(x - left, right - x);
        const dyEdge = Math.min(y - top, bottom - y);
        const inset = Math.min(dxEdge, dyEdge);
        if (inset < radius) {
            const cornerX = x < s / 2 ? left + radius : right - radius;
            const cornerY = y < s / 2 ? top + radius : bottom - radius;
            if ((x < left + radius || x > right - radius) && (y < top + radius || y > bottom - radius)) {
                return Math.hypot(x - cornerX, y - cornerY) - radius;
            }
        }
        return -Math.min(dxEdge, dyEdge);
    }
    return distOutside;
    void inside;
    void cx;
    void cy;
    void dx;
    void dy;
}

function png(size, painter) {
    const stride = size * 4 + 1;
    const raw = Buffer.alloc(stride * size);
    const blend = (x, y, r, g, b, a) => {
        if (x < 0 || y < 0 || x >= size || y >= size || a <= 0) return;
        const i = y * stride + 1 + x * 4;
        const srcA = Math.max(0, Math.min(255, a)) / 255;
        const dstA = raw[i + 3] / 255;
        const outA = srcA + dstA * (1 - srcA);
        if (outA <= 0) return;
        raw[i] = Math.round((r * srcA + raw[i] * dstA * (1 - srcA)) / outA);
        raw[i + 1] = Math.round((g * srcA + raw[i + 1] * dstA * (1 - srcA)) / outA);
        raw[i + 2] = Math.round((b * srcA + raw[i + 2] * dstA * (1 - srcA)) / outA);
        raw[i + 3] = Math.round(outA * 255);
    };
    painter(blend, size);
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(size, 0);
    ihdr.writeUInt32BE(size, 4);
    ihdr[8] = 8;
    ihdr[9] = 6;
    const idat = zlib.deflateSync(raw, { level: 9 });
    return Buffer.concat([
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
        chunk("IHDR", ihdr),
        chunk("IDAT", idat),
        chunk("IEND", Buffer.alloc(0))
    ]);
}

function paintAppIcon(withBackground) {
    return (px, size) => {
        const bg = [12, 16, 22];
        const fg = [236, 240, 244];
        if (withBackground) {
            for (let y = 0; y < size; y++) {
                for (let x = 0; x < size; x++) {
                    const d = roundRectDistance(x + 0.5, y + 0.5, size, size * 0.06, size * 0.22);
                    const a = Math.max(0, Math.min(1, 0.8 - d));
                    if (a > 0) px(x, y, bg[0], bg[1], bg[2], Math.round(a * 255));
                }
            }
        }
        const thickness = size * 0.038;
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                const d = forkDistance(x + 0.5, y + 0.5, size) - thickness;
                const a = Math.max(0, Math.min(1, 0.85 - d));
                if (a > 0) px(x, y, fg[0], fg[1], fg[2], Math.round(a * 255));
            }
        }
    };
}

function writeIcon(name, size, withBackground) {
    const file = path.join(outDir, name);
    fs.writeFileSync(file, png(size, paintAppIcon(withBackground)));
    console.log(name);
}

writeIcon("icon-192.png", 192, true);
writeIcon("icon-512.png", 512, true);
writeIcon("icon-maskable-512.png", 512, true);
writeIcon("icon-foreground.png", 512, false);

const androidSizes = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192
};
const androidDir = path.join(outDir, "android");
fs.mkdirSync(androidDir, { recursive: true });
for (const [folder, size] of Object.entries(androidSizes)) {
    const dir = path.join(androidDir, folder);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "ic_launcher.png"), png(size, paintAppIcon(true)));
    fs.writeFileSync(path.join(dir, "ic_launcher_round.png"), png(size, paintAppIcon(true)));
    fs.writeFileSync(path.join(dir, "ic_launcher_foreground.png"), png(size, paintAppIcon(false)));
}
