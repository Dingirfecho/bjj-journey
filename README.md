# Oss!

Dilemas y caminos del jiu-jitsu, cinturón por cinturón, con las técnicas en 3D y cámara que rota.

- `apps/web/`: el sitio, sin paso de build. Para verlo: `python3 -m http.server` en la raíz y abrir `http://localhost:8000/`.
- `apps/web/textos/`: todos los textos, un archivo por idioma (castellano, inglés, portugués, francés, griego e hindi). `es.js` es el original y el sitio siempre arranca en castellano. Después de tocar un texto: `node scripts/revisar-textos.mjs`.
- Al publicar cambios, subí el número de `?v=` en `apps/web/index.html` para que los navegadores no usen archivos viejos.
- `apps/web/js/escena.js`: el visor 3D (Three.js, incluido en `vendor/`).
- `apps/app/`, `apps/ios/`, `apps/android/`: las apps, con el sitio adentro (Capacitor). Cómo publicarlas: `PUBLICAR.md`.
- `scripts/tecnicas.txt` y `scripts/dilemas.txt`: qué transiciones de GrappleMap forman cada técnica y cada dilema, y quién ataca. Los textos están en `textos/es.js` con las mismas claves.
- `scripts/exportar.py`: genera un archivo por cinturón en `apps/web/data/`. Necesita numpy y `GrappleMap.txt`:
  `GRAPPLEMAP=ruta/GrappleMap.txt python3 scripts/exportar.py`

Un dilema, en el sentido de John Danaher, es un par de ataques encadenados que van en direcciones opuestas: la amenaza, y un cuerno por cada forma de defenderla. Hay 20 por cinturón y al menos 30 técnicas por cinturón.

Los movimientos salen de [GrappleMap](https://github.com/Eelis/GrappleMap), de dominio público. Three.js lleva licencia MIT. Las letras Dela Gothic One y Zen Kaku Gothic New y Noto Sans llevan licencia OFL.
