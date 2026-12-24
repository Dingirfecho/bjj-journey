# Cómo publicar Oss!

Las dos apps salen de la misma web (`apps/web`) y llevan todo adentro. Los números de versión están en `apps/app/package.json`; el número de build sube solo en cada envío.

- Id de la app: `fit.artesmarciales.oss`. Lo confirmaste el 24 de diciembre de 2026. **No se puede cambiar después del primer envío.**
- Nombre bajo el ícono: `Oss!`. Nombre en las tiendas: `Oss! Dilemas de jiu-jitsu`, porque un nombre tan corto suele estar tomado.
- Si Apple rechaza `Oss!` bajo el ícono por repetido, se cambia en `apps/ios/App/App/Info.plist` (`CFBundleDisplayName`), por ejemplo a `Oss! BJJ`.

## Antes de la primera vez

1. **El sitio ya está público** en GitHub Pages. Las tiendas piden que la política de privacidad abra: https://dingirfecho.github.io/bjj-journey/apps/web/privacidad.html
2. **Crear la app en cada tienda.**
   - App Store Connect: Apps, botón +, con el id de arriba. Si el id no aparece en la lista, regístralo antes en developer.apple.com, en Identifiers.
   - Play Console: Crear app.
3. **Cargar las claves en este repositorio**, desde la Mac y en la carpeta del repo. Las de Apple y la cuenta de servicio de Google pueden ser las mismas que usas para 108 Pujas, pero GitHub las guarda por repositorio y hay que cargarlas otra vez.

   | Secret | Cómo |
   |---|---|
   | `APPLE_APP_STORE`, `APPLE_KEY_ID`, `APPLE_ISSUER_ID`, `APPLE_TEAM_ID` | `bash scripts/cargar-claves-apple.sh AuthKey_XXXX.p8` |
   | `ANDROID_KEYSTORE`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` | `bash scripts/crear-clave-android.sh`, una sola vez |
   | `GOOGLE_PLAY_STORE` | a mano, en Settings, Secrets and variables, Actions. La cuenta de servicio necesita permiso sobre esta app en Play Console |

## Enviar una versión

En GitHub: Actions, **Publicar apps**, Run workflow.

- **iPhone:** llega a TestFlight. Pruébala ahí y después envíala a revisión desde App Store Connect.
- **Si las Mac de GitHub se demoran:** en tu Mac, con Xcode, `bash scripts/enviar-iphone.sh ~/Downloads/AuthKey_XXXX.p8` compila, firma y sube a TestFlight. Si la firma automática falla por permisos, se firma a mano con el certificado Apple Distribution que ya usan las otras apps, con un perfil nuevo para esta.
- **Android, la primera vez:** desmarca *Subir a Google Play*, descarga `android-aab` al pie de la ejecución y súbelo a mano en Prueba interna. Desde la segunda vez se sube solo.
- Si la cuenta de Play es **personal y creada después del 13 de noviembre de 2023**, Google exige una prueba cerrada con al menos 12 personas durante 14 días seguidos antes de publicar ([regla de Google](https://support.google.com/googleplay/android-developer/answer/14151465)).

## Qué poner en las fichas

| Campo | Dónde está |
|---|---|
| Textos en los seis idiomas | `store/texts/` |
| Capturas de iPhone (6,9"), iPad (13") y Android | `store/screenshots/<idioma>/` |
| Ícono y banner de Google Play | `store/play-icon-512.png`, `store/play-banner-1024x500.png` |

Todas las respuestas de los formularios, campo por campo, están en `store/FICHAS.md`.

## Probar sin las tiendas

**Compilar**, en Actions, arma las dos apps sin claves, a mano o en cada pull request. Al pie de la ejecución queda `oss-prueba-android`, un `.apk` que se instala directo en un teléfono Android.

En la Mac, con Node 24, Xcode y Android Studio:

    cd apps/app
    npm install
    npm run ios       # o: npm run android
