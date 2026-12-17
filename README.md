# Tunner

Afinador de instrumentos que funciona sin conexión.

## Descargar en Android

Cada vez que se actualiza la rama `main`, GitHub compila automáticamente la aplicación y publica el APK más reciente.

[**Descargar Tunner para Android**](https://github.com/DREW2108/Tunner/releases/latest/download/Tunner.apk)

Abre el enlace desde el teléfono, descarga `Tunner.apk` y pulsa el archivo para instalarlo. Si Android lo solicita, permite temporalmente que el navegador instale aplicaciones desconocidas. La aplicación necesita permiso de micrófono para afinar.

La app Android usa el origen seguro HTTPS local de Capacitor y declara los permisos de grabación y audio que necesita el WebView. Si Android todavía muestra el error anterior, instala el APK recién compilado desde el enlace de arriba; si ya tenías una compilación debug, desinstálala primero. Después, comprueba en **Ajustes → Apps → Tunner → Permisos → Micrófono** que esté permitido y que el control global de acceso al micrófono del teléfono esté activado.

Cada compilación aumenta el número de versión. La primera descarga estará disponible cuando termine el flujo **Crear APK Android** en la pestaña **Actions** del repositorio. Para descargar sin iniciar sesión, el repositorio debe ser público; si es privado, GitHub pedirá autenticación.

### Permitir actualizaciones sin desinstalar

Sin configurar una clave, GitHub publica un APK de depuración instalable. Android usa una clave temporal distinta en cada compilación, así que para instalar otra compilación tendrás que desinstalar la anterior primero (esto borra sus datos).

Para actualizaciones normales, crea una clave de firma **una sola vez** con `keytool -genkeypair -v -keystore tunner-upload-key.jks -alias tunner -keyalg RSA -keysize 2048 -validity 10000`. Guarda la contraseña y el archivo en un lugar seguro; no subas el archivo `.jks` al repositorio. En **Settings → Secrets and variables → Actions** del repositorio, añade estos secretos:

- `ANDROID_KEYSTORE_BASE64`: contenido Base64 del archivo `.jks` (en PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("tunner-upload-key.jks"))`).
- `ANDROID_KEYSTORE_PASSWORD`: contraseña del almacén.
- `ANDROID_KEY_ALIAS`: `tunner`.
- `ANDROID_KEY_PASSWORD`: contraseña de la clave.

Después de configurar los cuatro secretos, las siguientes compilaciones serán firmadas con esa misma clave y se podrán instalar como actualizaciones sin desinstalar.

## Compilar localmente

Se necesita Node.js 22, Java 21 y Android SDK:

1. Ejecuta `npm ci`.
2. Ejecuta `npm run android:web` para preparar los archivos web.
3. Ejecuta `npm run android:add` para generar el proyecto nativo Android.
4. Ejecuta `npm run android:prepare` y `npm run android:sync`.
5. En la carpeta `android`, ejecuta `./gradlew assembleDebug` (Windows: `gradlew.bat assembleDebug`).

El APK de depuración se genera en `android/app/build/outputs/apk/debug/app-debug.apk`.