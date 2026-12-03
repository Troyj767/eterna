import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'panel', pathMatch: 'full' },
  // /interfaces · 3 pantallas con componentes Ionic
  { path: 'panel', loadComponent: () => import('./interfaces/panel/panel.page').then((m) => m.PanelPage) },
  { path: 'logistica', loadComponent: () => import('./interfaces/logistica/logistica.page').then((m) => m.LogisticaPage) },
  { path: 'ajustes', loadComponent: () => import('./interfaces/ajustes/ajustes.page').then((m) => m.AjustesPage) },
  { path: 'modo_offline', loadComponent: () => import('./modo_offline/modo-offline.page').then((m) => m.ModoOfflinePage) },
  { path: 'detector_red', loadComponent: () => import('./detector_red/detector-red.page').then((m) => m.DetectorRedPage) },
  // /gestos · 4 gestos
  { path: 'gestos/swipe', loadComponent: () => import('./gestos/swipe-eliminar/swipe-eliminar.page').then((m) => m.SwipeEliminarPage) },
  { path: 'gestos/refresh', loadComponent: () => import('./gestos/pull-refresh/pull-refresh.page').then((m) => m.PullRefreshPage) },
  { path: 'gestos/pinch', loadComponent: () => import('./gestos/pinch-zoom/pinch-zoom.page').then((m) => m.PinchZoomPage) },
  { path: 'gestos/long-press', loadComponent: () => import('./gestos/long-press/long-press.page').then((m) => m.LongPressPage) },
];
