# Eterna · AP3 · Interfaces y gestos con Ionic + Angular
Grupo AppVengers: Erasmo José Minaya Taveras (100076710), Genesis Quezada (100076700), Franklin Jiménez (100076575).
Programación de Dispositivos Móviles (ISW-307) · UAPA

App de gestión y logística para una funeraria (las pantallas de la Semana 2). Proyecto **Ionic 8 + Angular 20** (componentes standalone).

## Cómo ejecutarla (con las herramientas de la Guía de Instalación)
```
cd eterna            # la carpeta de este proyecto
npm install          # instala las dependencias (crea node_modules)
ionic serve          # abre la app en Chrome (también sirve: npm start o ng serve)
```
En Chrome: F12 → Ctrl+Shift+M (modo dispositivo) para verla como teléfono. En modo dispositivo, el **pinch** se simula con **Shift + arrastrar** (o Ctrl + rueda del mouse, o doble clic).

## Dónde está cada entregable (según la consigna AP3)
| Entregable | Ubicación |
|---|---|
| /interfaces (3 pantallas + capturas) | `src/app/interfaces/` (panel, logistica, ajustes) |
| /gestos (4 gestos + propósito + capturas) | `src/app/gestos/` (swipe-eliminar, pull-refresh, pinch-zoom, long-press + `PROPOSITOS.txt`) |
| /menu (ion-menu + capturas) | `src/app/menu/` |
| ENLACE_GITHUB.txt | raíz del proyecto |

## Componentes por pantalla
| Pantalla | Componentes Ionic |
|---|---|
| Panel de control | ion-card, ion-list, ion-item-sliding, ion-refresher, ion-fab |
| Logística | ion-segment, ion-card, ion-list, ion-item-sliding, ion-fab |
| Ajustes | ion-card, ion-list, ion-toggle, ion-refresher, ion-fab |
| Menú lateral | ion-menu (+ ion-split-pane en `app.ts`), con íconos y encabezado con logo/nombre |

## Ejecutar en Android (emulador)
```
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init Eterna com.appvengers.eterna --web-dir=dist/app/browser
ionic build
npx cap add android
npx cap sync
npx cap open android      # Android Studio → Run ▶
```
En el emulador, mantén **Ctrl** y arrastra para simular el pinch.
