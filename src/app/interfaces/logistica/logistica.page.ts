import { Component, inject, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonSegment, IonSegmentButton, IonLabel, IonCard, IonCardContent, IonList, IonListHeader, IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonBadge, IonIcon, IonFab, IonFabButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { carOutline, homeOutline, peopleOutline, checkmarkOutline, checkmarkCircleOutline, timeOutline, ellipseOutline, notificationsOutline } from 'ionicons/icons';
import { TabBarComponent } from '../../shared/tab-bar.component';
import { AvisosService } from '../../shared/avisos.service';

interface Paso { hora: string; titulo: string; equipo: string; estado: string; clase: string; icono: string; }
const FLUJO: [string, string][] = [['Programado', 'gray'], ['Pendiente', 'warn'], ['En curso', 'acc'], ['Completado', 'ok']];

/**
 * PANTALLA 2 · Logística del servicio
 * Componentes Ionic usados (5): ion-segment, ion-card, ion-list, ion-item-sliding, ion-fab
 */
@Component({
  selector: 'app-logistica',
  templateUrl: './logistica.page.html',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonSegment, IonSegmentButton, IonLabel, IonCard, IonCardContent, IonList, IonListHeader, IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonBadge, IonIcon, IonFab, IonFabButton, TabBarComponent],
})
export class LogisticaPage {
  private avisos = inject(AvisosService);

  pasos = signal<Paso[]>([
    { hora: '2:00 p. m.', titulo: 'Recogida del cuerpo', equipo: 'Equipo A', estado: 'Completado', clase: 'ok', icono: 'checkmark-circle-outline' },
    { hora: '4:00 p. m.', titulo: 'Velación · Sala 2', equipo: 'Equipo B', estado: 'En curso', clase: 'acc', icono: 'time-outline' },
    { hora: '6:30 p. m.', titulo: 'Traslado · Carroza 1', equipo: 'Chofer asignado', estado: 'Pendiente', clase: 'warn', icono: 'ellipse-outline' },
    { hora: 'Mañana 10:00 a. m.', titulo: 'Sepelio · Camposanto', equipo: 'Equipo A', estado: 'Programado', clase: 'gray', icono: 'ellipse-outline' },
  ]);

  constructor() { addIcons({ carOutline, homeOutline, peopleOutline, checkmarkOutline, checkmarkCircleOutline, timeOutline, ellipseOutline, notificationsOutline }); }

  /** Gesto swipe: avanza el estado (Programado → Pendiente → En curso → Completado). */
  async avanzar(i: number, sliding: IonItemSliding) {
    await sliding.close();
    const actual = FLUJO.findIndex((f) => f[0] === this.pasos()[i].estado);
    const [estado, clase] = FLUJO[Math.min(actual + 1, FLUJO.length - 1)];
    this.pasos.update((l) => l.map((p, k) => (k === i ? { ...p, estado, clase } : p)));
    this.avisos.toast('Estado: ' + estado, 'primary');
  }

  notificar() {
    this.avisos.confirmar('¿Notificar a la familia?', 'Se enviará el aviso del servicio a la familia Pérez.', 'Enviar', () => this.avisos.toast('Aviso enviado', 'primary'));
  }
}
