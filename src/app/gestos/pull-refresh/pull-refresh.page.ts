import { Component, inject, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonRefresher, IonRefresherContent, IonCard, IonCardContent, IonList, IonListHeader, IonItem, IonLabel, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { timeOutline, carOutline, leafOutline } from 'ionicons/icons';
import { AvisosService } from '../../shared/avisos.service';

/**
 * GESTO 2 · Pull-to-refresh  ·  componente: ion-refresher
 * Propósito: actualizar la agenda de servicios con un gesto, sin buscar un botón.
 */
@Component({
  selector: 'app-pull-refresh',
  templateUrl: './pull-refresh.page.html',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonRefresher, IonRefresherContent, IonCard, IonCardContent, IonList, IonListHeader, IonItem, IonLabel, IonIcon],
})
export class PullRefreshPage {
  private avisos = inject(AvisosService);
  private n = 0;
  private nuevos = [
    ['Velación · Sala 1', 'Familia Gómez · 8:00 p. m.'],
    ['Traslado · Carroza 2', 'Familia Díaz · 9:15 p. m.'],
    ['Sepelio · Camposanto', 'Familia Rosario · Mañana'],
  ];
  agenda = signal<{ titulo: string; sub: string; icono: string }[]>([
    { titulo: 'Velación · Sala 2', sub: 'Familia Pérez · 4:00 p. m.', icono: 'time-outline' },
    { titulo: 'Traslado · Carroza 1', sub: 'Familia Rodríguez · 6:30 p. m.', icono: 'car-outline' },
  ]);
  constructor() { addIcons({ timeOutline, carOutline, leafOutline }); }

  actualizar(ev: CustomEvent) {
    setTimeout(() => {
      const [titulo, sub] = this.nuevos[this.n++ % this.nuevos.length];
      this.agenda.update((l) => [{ titulo, sub, icono: 'time-outline' }, ...l]);
      (ev.target as HTMLIonRefresherElement).complete();
      this.avisos.toast('Agenda actualizada');
    }, 1200);
  }
}
