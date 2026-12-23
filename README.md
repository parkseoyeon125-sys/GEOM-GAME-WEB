# GEOM GAME — Portal Web

Sitio web oficial de **GEOM GAME** (**GEOM STUDIOS**) para descargar el **GEOM GAME Launcher** para Windows.

## Estructura conectada
- `Web/` — Portal de descarga del Launcher (`downloads/GEOM-GAME-Launcher-Setup-1.0.0.exe`).
- `Launcher/` — Cliente de escritorio (`npm run build:local` + `npm run build:installer` generan el instalador directo en `Web/downloads/`).
- `PC/` — Juego **BEATCORE STAGE** (`npm run publish:kstage` desde `Launcher/` lo empaqueta limpio para el servidor del Launcher).

## Flujo completo
1. El usuario visita `Web/` y descarga **GEOM GAME Launcher**.
2. Instala el Launcher e inicia sesión.
3. Dentro de la biblioteca del Launcher, descarga y ejecuta los juegos publicados (por ejemplo, **BEATCORE STAGE**).
