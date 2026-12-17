const fs = require("fs");
const path = require("path");

const gradlePath = path.join(__dirname, "..", "android", "app", "build.gradle");
const required = [
    "ANDROID_KEYSTORE_PATH",
    "ANDROID_KEYSTORE_PASSWORD",
    "ANDROID_KEY_ALIAS",
    "ANDROID_KEY_PASSWORD"
];

if (required.some((name) => !process.env[name])) {
    console.log("No hay clave de firma configurada; se generará un APK debug instalable.");
    process.exit(0);
}

let gradle = fs.readFileSync(gradlePath, "utf8");
if (gradle.includes("signingConfigs {")) {
    throw new Error("El archivo Gradle ya contiene una configuración de firma.");
}

gradle = gradle.replace(
    /android\s*\{\s*/,
    `android {\n    signingConfigs {\n        release {\n            storeFile file(System.getenv('ANDROID_KEYSTORE_PATH'))\n            storePassword System.getenv('ANDROID_KEYSTORE_PASSWORD')\n            keyAlias System.getenv('ANDROID_KEY_ALIAS')\n            keyPassword System.getenv('ANDROID_KEY_PASSWORD')\n        }\n    }\n\n`
);

gradle = gradle.replace(
    /buildTypes\s*\{\s*release\s*\{/,
    "buildTypes {\n        release {\n            signingConfig signingConfigs.release"
);

if (!gradle.includes("signingConfig signingConfigs.release")) {
    throw new Error("No se pudo agregar la firma de lanzamiento a build.gradle.");
}

fs.writeFileSync(gradlePath, gradle);
console.log("Firma de lanzamiento configurada; la clave privada no se incluirá en el APK.");