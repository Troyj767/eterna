import { Component, inject, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonCard, IonCardContent, IonList, IonItem, IonLabel, IonIcon, IonItemSliding, IonItemOptions, IonItemOption } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { timeOutline, carOutline, leafOutline, trashOutline } from 'ionicons/icons';
import { AvisosService } from '../../shared/avisos.service';
import { Evento } from '../../shared/models';

/**
 * GESTO 1 · Swipe para eliminar  ·  componente: ion-item-sliding
 * Propósito: quitar un evento cancelado de la agenda con un solo movimiento.
 */
@Component({
  selector: 'app-swipe-eliminar',
  templateUrl: './swipe-eliminar.page.html',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonCard, IonCardContent, IonList, IonItem, IonLabel, IonIcon, IonItemSliding, IonItemOptions, IonItemOption],
})
export class SwipeEliminarPage {
  private avisos = inject(AvisosService);
  eventos = signal<Evento[]>([
    { id: 1, titulo: 'Velación · Sala 2', sub: 'Familia Pérez · 4:00 p. m.', estado: '', clase: 'ok', icono: 'time-outline' },
    { id: 2, titulo: 'Traslado · Carroza 1', sub: 'Familia Rodríguez · 6:30 p. m.', estado: '', clase: 'warn', icono: 'car-outline' },
    { id: 3, titulo: 'Sepelio · Camposanto', sub: 'Familia Santos · Mañana', estado: '', clase: 'acc', icono: 'leaf-outline' },
  ]);
  constructor() { addIcons({ timeOutline, carOutline, leafOutline, trashOutline }); }

  async eliminar(id: number, sliding: IonItemSliding) {
    await sliding.close();
    this.eventos.update((l) => l.filter((e) => e.id !== id));
    this.avisos.toast('Evento eliminado');
  }
}
