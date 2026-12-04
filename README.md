# Eterna · AP3 y AP4 · Interfaces, gestos y conectividad con Ionic + Angular
Grupo AppVengers: Erasmo José Minaya Taveras (100076710), Genesis Quezada (100076700), Franklin Jiménez (100076575).
Programación de Dispositivos Móviles (ISW-307) · UAPA

App de gestión y logística para una funeraria (las pantallas de la Semana 2). Proyecto **Ionic 8 + Angular 20** (componentes standalone) con **Capacitor**. La Semana 3 (AP3) agregó interfaces, gestos y menú; la Semana 4 (AP4) agrega el módulo de conectividad: detector de red, modo offline y sincronización.

## Cómo ejecutarla (con las herramientas de la Guía de Instalación)
```
cd eterna            # la carpeta de este proyecto
npm install          # instala las dependencias (crea node_modules)
ionic serve          # abre la app en Chrome (también sirve: npm start o ng serve)
```
En Chrome: F12 → Ctrl+Shift+M (modo dispositivo) para verla como teléfono. En modo dispositivo, el **pinch** se simula con **Shift + arrastrar** (o Ctrl + rueda del mouse, o doble clic).

## Dónde está cada entregable (AP3 y AP4)
| Entregable | Ubicación |
|---|---|
| /interfaces (3 pantallas) | `src/app/interfaces/` (panel, logistica, ajustes) |
| /gestos (4 gestos + propósito) | `src/app/gestos/` (swipe-eliminar, pull-refresh, pinch-zoom, long-press + `PROPOSITOS.txt`) |
| /menu (ion-menu) | `src/app/menu/` |
| /detector_red (estado de red con Capacitor) | `src/app/detector_red/` (AP4) |
| /modo_offline (almacenamiento local + sincronización) | `src/app/modo_offline/` (AP4) |
| /documentacion (diagrama de flujo, decisiones de diseño, capturas) | `documentacion/` (AP4) |
| ENLACE_GITHUB.txt | raíz del proyecto |

## AP4 · Módulo de conectividad

### Cómo funciona (integración)
```
@capacitor/network ──► NetworkService.status() ──► OfflineStorageService.isOnline() ──► effect ──► synchronizePending()
 (getStatus +            (señal con `connected`      (+ interruptor de simulación)        (corre al      (cola → «sincronizado»)
  networkStatusChange)    y `connectionType`)                                              recuperar red)
```
- **Detector** (`src/app/detector_red/`, Franklin): `network.service.ts` consulta `Network.getStatus()` al abrir y escucha `Network.addListener('networkStatusChange', ...)`. La pantalla `/detector_red` muestra «En línea» / «Sin conexión» y el tipo de conexión (Wi-Fi, datos móviles).
- **Modo offline** (`src/app/modo_offline/`, Génesis): guarda registros con `@ionic/storage-angular` (estado `pendiente` / `sincronizado`), muestra «Estás sin conexión, tus datos se guardarán localmente» y sincroniza sola al volver la red.
- **Integración** (Erasmo): `OfflineStorageService` ya no escucha `window` por su cuenta; lee `NetworkService.status()?.connected` y un `effect` dispara la sincronización cada vez que hay conexión (o se apaga el interruptor de simulación). Mientras el detector aún no responde (`status` es `null`) se usa `navigator.onLine`.

### Cómo probarlo
1. `npm install` y `npm start` (abre `http://localhost:8100`).
2. F12 → Ctrl+Shift+M (modo teléfono) → pestaña **Network** → menú **Sin limitaciones / No throttling** → **Sin conexión / Offline**.
3. `/detector_red`: cambia a «Sin conexión» al cortar la red y vuelve a «En línea» al restaurarla.
4. `/modo_offline`: sin red, guarda un registro (queda «En cola»); al restaurar la red pasa solo a «Sincronizado · demo». Recarga la página con red: el registro sigue ahí.
5. No recargues con F5 estando en **Offline** (el servidor de desarrollo deja de ser alcanzable); recarga primero con red.

El interruptor **Simular modo sin conexión** permite probar el flujo sin tocar la red del navegador.

### Lo que verificamos
- Compilación sin errores (`ng build`) y recorrido completo en Chromium simulando la pérdida de red (detector, guardado local, sincronización al reconectar y persistencia tras recargar), sin errores en consola.
- **No probado en Android** (emulador o dispositivo): la verificación fue en el navegador.

### Hallazgos y limitaciones
- **Sincronización de demostración:** el proyecto no tiene backend ni API. La sincronización solo cambia el estado de la cola a «sincronizado» en el propio dispositivo; para un servidor real hay que conectar `synchronizePending()` (`offline-storage.service.ts`) al endpoint. Solo se sincronizan altas; no hay resolución de conflictos de edición.
- **El detector es una pantalla, no un componente reutilizable:** `/detector_red` muestra el estado, pero no hay indicador incrustable en otras pantallas. La integración se hizo compartiendo el servicio (`NetworkService`), no un componente.
- **Capacitor 9:** `package.json` usa `@capacitor/core ^9` y `@capacitor/network ^9`. Funcionan en el navegador con Node 22. En cambio `@capacitor/cli` 9 exige **Node 24 o superior**; por eso `@capacitor/cli` no está en `package.json` y `capacitor.config.ts` no se generó en el repo. Quien vaya a correr en Android necesita Node 24 (ver la sección de Android).
- **Permiso en Android:** `@capacitor/network` declara `ACCESS_NETWORK_STATE`; no se comprobó en un proyecto Android generado.
- El PDF de documentación y el video no están en el repositorio; se entregan en la carpeta de Drive del equipo.

## Componentes por pantalla
| Pantalla | Componentes Ionic |
|---|---|
| Panel de control | ion-card, ion-list, ion-item-sliding, ion-refresher, ion-fab |
| Logística | ion-segment, ion-card, ion-list, ion-item-sliding, ion-fab |
| Ajustes | ion-card, ion-list, ion-toggle, ion-refresher, ion-fab |
| Menú lateral | ion-menu (+ ion-split-pane en `app.ts`), con íconos y encabezado con logo/nombre |

## Ejecutar en Android (emulador)
Requiere **Node 24 o superior** (por `@capacitor/cli` 9) y Android Studio. Sin probar en este proyecto.
```
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init Eterna com.appvengers.eterna --web-dir=dist/app/browser
ionic build
npx cap add android
npx cap sync
npx cap open android      # Android Studio → Run ▶
```
En el emulador, mantén **Ctrl** y arrastra para simular el pinch.
