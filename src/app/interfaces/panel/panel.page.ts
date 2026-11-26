import { Component, computed, inject, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonMenuButton, IonContent, IonRefresher, IonRefresherContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonChip, IonList, IonListHeader, IonLabel, IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonBadge, IonIcon, IonFab, IonFabButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { notificationsOutline, timeOutline, carOutline, leafOutline, trashOutline, add } from 'ionicons/icons';
import { TabBarComponent } from '../../shared/tab-bar.component';
import { AvisosService } from '../../shared/avisos.service';
import { Evento } from '../../shared/models';

/**
 * PANTALLA 1 · Panel de control
 * Componentes Ionic usados (5): ion-card, ion-list, ion-item-sliding, ion-refresher, ion-fab
 */
@Component({
  selector: 'app-panel',
  templateUrl: './panel.page.html',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonMenuButton, IonContent, IonRefresher, IonRefresherContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonChip, IonList, IonListHeader, IonLabel, IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonBadge, IonIcon, IonFab, IonFabButton, TabBarComponent],
})
export class PanelPage {
  private avisos = inject(AvisosService);
  private siguiente = 4;

  eventos = signal<Evento[]>([
    { id: 1, titulo: 'Velación · Sala 2', sub: 'Familia Pérez · 4:00 p. m.', estado: 'En curso', clase: 'ok', icono: 'time-outline' },
    { id: 2, titulo: 'Traslado · Carroza 1', sub: 'Familia Rodríguez · 6:30 p. m.', estado: 'Pendiente', clase: 'warn', icono: 'car-outline' },
    { id: 3, titulo: 'Sepelio · Camposanto', sub: 'Familia Santos · Mañana', estado: 'Programado', clase: 'acc', icono: 'leaf-outline' },
  ]);
  total = computed(() => 4 + this.eventos().length);

  constructor() { addIcons({ notificationsOutline, timeOutline, carOutline, leafOutline, trashOutline, add }); }

  /** Gesto pull-to-refresh: agrega un evento nuevo al arrastrar hacia abajo. */
  actualizar(ev: CustomEvent) {
    setTimeout(() => {
      this.eventos.update((l) => [{ id: this.siguiente++, titulo: 'Velación · Sala 1', sub: 'Familia Gómez · 8:00 p. m.', estado: 'Nuevo', clase: 'acc', icono: 'time-outline' }, ...l]);
      (ev.target as HTMLIonRefresherElement).complete();
      this.avisos.toast('Panel actualizado');
    }, 1200);
  }

  /** Gesto swipe: al tocar «Eliminar» se cierra el item y se quita de la lista. */
  async eliminar(id: number, sliding: IonItemSliding) {
    await sliding.close();
    this.eventos.update((l) => l.filter((e) => e.id !== id));
    this.avisos.toast('Evento eliminado');
  }

  nuevoServicio() { this.avisos.toast('Abriendo «Nuevo servicio»…', 'primary'); }
  notificaciones() { this.avisos.toast('Sin notificaciones nuevas'); }
}
