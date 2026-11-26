import { AfterViewInit, Component, ElementRef, inject, viewChildren } from '@angular/core';
import { ActionSheetController, createGesture, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonCard, IonCardContent, IonList, IonItem, IonLabel, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { timeOutline, carOutline, leafOutline, eyeOutline, notificationsOutline, trashOutline, close } from 'ionicons/icons';
import { AvisosService } from '../../shared/avisos.service';

/**
 * GESTO 4 · Long-press (mantener presionado) para abrir un menú contextual
 * Propósito: abrir las acciones de un servicio (ver detalle, notificar, cancelar)
 * sin llenar la pantalla de botones.
 */
@Component({
  selector: 'app-long-press',
  templateUrl: './long-press.page.html',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent, IonCard, IonCardContent, IonList, IonItem, IonLabel, IonIcon],
})
export class LongPressPage implements AfterViewInit {
  private sheet = inject(ActionSheetController);
  private avisos = inject(AvisosService);
  private readonly TIEMPO = 500; // ms que hay que mantener presionado

  filas = viewChildren('fila', { read: ElementRef });
  servicios = [
    { nombre: 'Velación · Sala 2', sub: 'Familia Pérez · 4:00 p. m.', icono: 'time-outline' },
    { nombre: 'Traslado · Carroza 1', sub: 'Familia Rodríguez · 6:30 p. m.', icono: 'car-outline' },
    { nombre: 'Sepelio · Camposanto', sub: 'Familia Santos · Mañana', icono: 'leaf-outline' },
  ];

  constructor() { addIcons({ timeOutline, carOutline, leafOutline, eyeOutline, notificationsOutline, trashOutline, close }); }

  ngAfterViewInit() {
    this.filas().forEach((ref, i) => {
      const el = ref.nativeElement as HTMLElement;
      let temporizador: ReturnType<typeof setTimeout> | undefined;
      const cancelar = () => { clearTimeout(temporizador); temporizador = undefined; el.classList.remove('presionando'); };

      // createGesture() es la API de gestos de Ionic; gesture.enable() lo activa.
      const gesto = createGesture({
        el,
        gestureName: 'long-press',
        threshold: 0,
        onStart: () => {
          el.classList.add('presionando');
          temporizador = setTimeout(() => {
            el.classList.remove('presionando');
            if (navigator.vibrate) navigator.vibrate(30);
            this.menuContextual(this.servicios[i].nombre);
          }, this.TIEMPO);
        },
        // si el dedo se mueve, es un swipe y no un long-press
        onMove: (d) => { if (Math.abs(d.deltaX) > 10 || Math.abs(d.deltaY) > 10) cancelar(); },
        onEnd: cancelar,
      });
      gesto.enable();
    });
  }

  async menuContextual(nombre: string) {
    const hoja = await this.sheet.create({
      header: nombre,
      buttons: [
        { text: 'Ver detalle', icon: 'eye-outline', handler: () => this.avisos.toast('Detalle de ' + nombre) },
        { text: 'Notificar a la familia', icon: 'notifications-outline', handler: () => this.avisos.toast('Aviso enviado', 'primary') },
        { text: 'Cancelar servicio', role: 'destructive', icon: 'trash-outline', handler: () => this.avisos.toast('Servicio cancelado') },
        { text: 'Cerrar', role: 'cancel', icon: 'close' },
      ],
    });
    await hoja.present();
  }
}
