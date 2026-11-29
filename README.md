# Simulador de escáner láser 3D

Simulador interactivo de un escáner láser 3D por **tiempo de vuelo** (ToF), hecho con HTML + three.js. Funciona sin internet.

## Qué simula
- Un cabezal que gira en horizontal y un espejo que gira en vertical.
- Un pulso láser por cada medida; se calcula la distancia con `d = c · t / 2`.
- Cada medida genera un punto XYZ; miles de puntos forman la nube de puntos.

## Controles
- Arrastrar: girar la cámara · Rueda: acercar o alejar.
- Resolución: baja (1,5°), media (1°), alta (0,6°), muy alta (0,3°) y ultra (0,2°).
- Color de la nube: por distancia, altura, intensidad o verde.
- Vistas: general, desde el escáner y superior.

## Cómo usarlo
Abre `index.html` en un navegador (Chrome, Edge, Firefox).

## Publicarlo en GitHub Pages
1. Crea un repositorio nuevo en GitHub y sube todos los archivos de esta carpeta.
2. Ve a **Settings → Pages**.
3. En **Source** elige *Deploy from a branch*, rama `main` y carpeta `/ (root)`.
4. Pasados un par de minutos tendrás la dirección `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

Esa dirección se puede usar en PowerPoint con un complemento de página web (Web Viewer o LiveWeb) o con un hipervínculo.

## Licencias
- three.js r128 (`three.min.js`) es MIT; su licencia está en `LICENSE-three.js.txt`.
