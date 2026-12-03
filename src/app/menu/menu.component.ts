import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AlertController, ToastController, IonMenu, IonHeader, IonToolbar, IonContent, IonList, IonListHeader, IonItem, IonLabel, IonIcon, IonMenuToggle } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { homeOutline, carOutline, settingsOutline, hammerOutline, listOutline, cloudDownloadOutline, expandOutline, handLeftOutline, logOutOutline, leafOutline, cloudOfflineOutline, wifiOutline } from 'ionicons/icons';

/**
 * MENÚ LATERAL · ion-menu con navegación, íconos y encabezado (logo y nombre).
 * Se usa junto a ion-split-pane (ver app.ts) para que en tablet quede fijo.
 */
@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive, IonMenu, IonHeader, IonToolbar, IonContent, IonList, IonListHeader, IonItem, IonLabel, IonIcon, IonMenuToggle],
  templateUrl: './menu.component.html',
})
export class MenuComponent {
  private alerta = inject(AlertController);
  private aviso = inject(ToastController);

  interfaces = [
    { titulo: 'Panel de control', url: '/panel', icono: 'home-outline' },
    { titulo: 'Logística', url: '/logistica', icono: 'car-outline' },
    { titulo: 'Ajustes', url: '/ajustes', icono: 'settings-outline' },
    { titulo: 'Detector de red', url: '/detector_red', icono: 'wifi-outline' },
    { titulo: 'Modo offline', url: '/modo_offline', icono: 'cloud-offline-outline' },
  ];
  gestos = [
    { titulo: '1 · Swipe para eliminar', url: '/gestos/swipe', icono: 'hand-left-outline' },
    { titulo: '2 · Pull-to-refresh', url: '/gestos/refresh', icono: 'cloud-download-outline' },
    { titulo: '3 · Pinch / Zoom', url: '/gestos/pinch', icono: 'expand-outline' },
    { titulo: '4 · Long-press', url: '/gestos/long-press', icono: 'list-outline' },
  ];

  constructor() {
    addIcons({ homeOutline, carOutline, settingsOutline, hammerOutline, listOutline, cloudDownloadOutline, expandOutline, handLeftOutline, logOutOutline, leafOutline, cloudOfflineOutline, wifiOutline });
  }

  async cerrarSesion() {
    const a = await this.alerta.create({
      header: '¿Cerrar sesión?',
      message: 'Tendrás que volver a ingresar.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Sí, cerrar', role: 'confirm', handler: async () => (await this.aviso.create({ message: 'Sesión cerrada', duration: 1800, position: 'top' })).present() },
      ],
    });
    await a.present();
  }
}
