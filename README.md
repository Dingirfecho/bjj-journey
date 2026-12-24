# Oss!

Dilemas y caminos del jiu-jitsu, cinturón por cinturón, con las técnicas en 3D y cámara que rota.

- `apps/web/`: el sitio, sin paso de build. Para verlo: `python3 -m http.server` en la raíz y abrir `http://localhost:8000/`.
- `apps/web/textos/es.js`: todos los textos. Cada idioma nuevo lleva la misma estructura.
- `apps/web/js/escena.js`: el visor 3D (Three.js, incluido en `vendor/`).
- `scripts/tecnicas.json`: qué transiciones de GrappleMap forman cada técnica y quién la hace.
- `scripts/dilemas.json`: el árbol de cada dilema en 3D (decisión, reacción, final). Los textos están en `lucha`, dentro de `textos/es.js`, con las mismas claves.
- `scripts/exportar.py`: genera los dos archivos de `apps/web/data/`. Necesita numpy y `GrappleMap.txt`:
  `GRAPPLEMAP=ruta/GrappleMap.txt python3 scripts/exportar.py`

Los movimientos salen de [GrappleMap](https://github.com/Eelis/GrappleMap), de dominio público. Three.js lleva licencia MIT. Las letras Dela Gothic One y Zen Kaku Gothic New llevan licencia OFL.
