# Cómo publicar Oss!

Todo se hace desde GitHub, con el navegador. No hace falta una Mac. Las dos apps llevan adentro la misma web (`apps/web`) y funcionan sin conexión.

- Id de la app: `fit.artesmarciales.oss`, confirmado por Federico el 24 de diciembre de 2026. **No se puede cambiar después del primer envío.**
- Nombre bajo el ícono: `Oss!`. En las tiendas: `Oss! Dilemas de jiu-jitsu`, porque un nombre tan corto suele estar tomado. Si Apple rechaza `Oss!` bajo el ícono, se cambia `CFBundleDisplayName` en `apps/ios/App/App/Info.plist`, por ejemplo a `Oss! BJJ`.
- La versión está en `apps/app/package.json`; el número de build sube solo.

## Una sola vez

**1. Cargar las claves** en [Settings, Secrets and variables, Actions](https://github.com/Dingirfecho/bjj-journey/settings/secrets/actions). Nunca van en un chat ni en el repo. Las de Apple y `GOOGLE_PLAY_STORE` son las mismas que en Maratón de la Muzza, pero GitHub las guarda por repositorio.

| Secret | Qué es |
|---|---|
| `APPLE_APP_STORE` | todo el texto del archivo `.p8` de la clave con rol **Admin** |
| `APPLE_KEY_ID`, `APPLE_ISSUER_ID` | App Store Connect, Users and Access, Integrations |
| `APPLE_TEAM_ID` | developer.apple.com, Membership |
| `ANDROID_KEYSTORE_PASSWORD` | una contraseña nueva de 20 caracteres o más, guardada en un gestor de contraseñas |
| `ANDROID_KEYSTORE` | sale del paso 2 |
| `GOOGLE_PLAY_STORE` | el JSON de la cuenta de servicio, que necesita permiso sobre esta app en Play Console |

**2. Crear la clave de Android.** En Actions, correr **Crear clave de Android**. Al pie de la ejecución, descargar `clave-android`, cargar todo el texto de `ANDROID_KEYSTORE.txt` como `ANDROID_KEYSTORE`, guardar el `.jks` en un lugar seguro y borrar ese archivo de la ejecución.

**3. Crear la app en las tiendas** con el id de arriba. Correr antes **Cargar ficha de Apple**: registra el id y termina en error avisando que falta crear la app. Después crearla en App Store Connect (Apps, botón +) y en Play Console (Crear app). Idioma principal, español.

## Cada versión

1. **Publicar apps**, en Actions. El iPhone llega a TestFlight. En Android, la primera vez: desmarcar *Subir a Google Play*, descargar `android-aab` y subirlo a mano en *Prueba interna*. Desde la segunda sube solo.
2. **Cargar ficha de Apple** y **Cargar ficha de Google Play**: textos, capturas, precio, países y último build. No envían nada a revisión.
3. **Enviar a revisión de Apple**: sin marcar la casilla, carga las declaraciones y las notas (`store/notas-apple.txt`); con la casilla marcada, además envía. App Privacy se publica a mano en App Store Connect. El video de la app en un iPhone se adjunta antes de enviar, porque después el campo se bloquea.
4. En Google Play, completar los formularios y los países con `store/FICHAS.md` y enviar a mano.

Google exige una prueba cerrada con 12 personas durante 14 días si la cuenta de Play es personal y posterior al 13 de noviembre de 2023 ([regla](https://support.google.com/googleplay/android-developer/answer/14151465)).

## Probar sin las tiendas

**Compilar**, en Actions, arma las dos apps sin claves. Al pie de la ejecución queda `oss-prueba-android`, un `.apk` que se instala directo en un teléfono Android.

Cuando cambia la web: `node scripts/revisar-textos.mjs`. Si cambian las pantallas, `store/make-screenshots.cjs` rehace las capturas; si cambia el ícono, `apps/app/make-assets.cjs`.
