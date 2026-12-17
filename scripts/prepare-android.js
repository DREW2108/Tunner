const fs = require("fs");
const path = require("path");

const manifestPath = path.join(__dirname, "..", "android", "app", "src", "main", "AndroidManifest.xml");
const gradlePath = path.join(__dirname, "..", "android", "app", "build.gradle");

if (!fs.existsSync(manifestPath)) {
    throw new Error("No se encontró el manifiesto Android. Ejecuta primero npm run android:add.");
}

let manifest = fs.readFileSync(manifestPath, "utf8");
const permissions = [
    "android.permission.RECORD_AUDIO",
    "android.permission.MODIFY_AUDIO_SETTINGS"
];

for (const permissionName of permissions) {
    const permission = `<uses-permission android:name="${permissionName}" />`;
    if (!manifest.includes(permission)) {
        manifest = manifest.replace(/(<manifest\b[^>]*>)/, `$1\n    ${permission}`);
    }
}

if (manifest !== fs.readFileSync(manifestPath, "utf8")) {
    fs.writeFileSync(manifestPath, manifest);
}

const versionCode = process.env.ANDROID_VERSION_CODE || "1";
if (!/^[1-9]\d*$/.test(versionCode)) {
    throw new Error("ANDROID_VERSION_CODE debe ser un entero positivo.");
}

let gradle = fs.readFileSync(gradlePath, "utf8");
if (!/versionCode\s+\d+/.test(gradle)) {
    throw new Error("No se encontró versionCode en android/app/build.gradle.");
}

gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
gradle = gradle.replace(/versionName\s+"[^"]*"/, `versionName "1.0.${versionCode}"`);
fs.writeFileSync(gradlePath, gradle);

console.log(`Permiso de micrófono configurado. Versión Android: 1.0.${versionCode} (${versionCode}).`);