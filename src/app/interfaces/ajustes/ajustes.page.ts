import { Component, inject } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonRefresher, IonRefresherContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonList, IonListHeader, IonLabel, IonItem, IonToggle, IonIcon, IonFab, IonFabButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { fingerPrintOutline, notificationsOutline, languageOutline, businessOutline, pricetagsOutline, peopleOutline, logOutOutline } from 'ionicons/icons';
import { TabBarComponent } from '../../shared/tab-bar.component';
import { AvisosService } from '../../shared/avisos.service';

/**
 * PANTALLA 3 · Ajustes y cierre de sesión
 * Componentes Ionic usados (5): ion-card, ion-list, ion-toggle, ion-refresher, ion-fab
 */
@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.page.html',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonRefresher, IonRefresherContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonList, IonListHeader, IonLabel, IonItem, IonToggle, IonIcon, IonFab, IonFabButton, TabBarComponent],
})
export class AjustesPage {
  private avisos = inject(AvisosService);

  cuenta = [
    { icono: 'finger-print-outline', texto: 'Seguridad: huella y PIN' },
    { icono: 'language-outline', texto: 'Idioma y formato' },
  ];
  operacion = [
    { icono: 'business-outline', texto: 'Salas y sucursales' },
    { icono: 'pricetags-outline', texto: 'Catálogo de paquetes' },
    { icono: 'people-outline', texto: 'Personal y turnos' },
  ];

  constructor() { addIcons({ fingerPrintOutline, notificationsOutline, languageOutline, businessOutline, pricetagsOutline, peopleOutline, logOutOutline }); }

  abrir(texto: string) { this.avisos.toast(texto); }

  sincronizar(ev: CustomEvent) {
    setTimeout(() => { (ev.target as HTMLIonRefresherElement).complete(); this.avisos.toast('Ajustes sincronizados'); }, 1000);
  }

  cerrarSesion() {
    this.avisos.confirmar('¿Cerrar sesión?', 'Tendrás que volver a ingresar para ver los servicios del día.', 'Sí, cerrar', () => this.avisos.toast('Sesión cerrada'));
  }
}
