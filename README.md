# LiDAR ToF · Simulador de escáner láser 3D

Simulador interactivo de un escáner láser por tiempo de vuelo (Time of Flight).

## Cómo usarlo
Abre `index.html` con doble clic en cualquier navegador moderno. No necesita internet
ni servidor: Three.js r128 y OrbitControls están incluidos en `libs/`.

## Estructura
- `index.html`  Interfaz (barra superior, paneles, visor 3D, barra de estado)
- `style.css`   Estilos
- `app.js`      Escena 3D, simulación del escáner, nube de puntos e instrumentación
- `libs/`       Three.js r128 y OrbitControls (licencia MIT, ver THREE-LICENSE.txt)

## Atajos
Espacio: iniciar/pausar · R: reiniciar · G: mostrar/ocultar geometrías · 1–5: cambiar de vista

## Fundamento
Cada pulso mide el tiempo de ida y vuelta t; la distancia es d = c·t/2 y, con el
azimut y la elevación del espejo, se obtiene el punto (x, y, z) de la nube.
