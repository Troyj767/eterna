import { Component, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonMenuButton, IonContent, IonCard, IonCardContent, IonBadge } from '@ionic/angular/standalone';

/**
 * GESTO 3 · Pinch / Zoom sobre una imagen (plano de salas y estacionamiento)
 * Propósito: acercar el plano para ver el detalle de cada espacio.
 * Usa «pointer events»: con dos dedos hace zoom; con un dedo arrastra la imagen acercada.
 */
@Component({
  selector: 'app-pinch-zoom',
  templateUrl: './pinch-zoom.page.html',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonMenuButton, IonContent, IonCard, IonCardContent, IonBadge],
})
export class PinchZoomPage {
  escala = signal(1);
  tx = signal(0);
  ty = signal(0);

  private dedos = new Map<number, { x: number; y: number }>();
  private dist0 = 0;
  private escala0 = 1;
  private ultimo = { x: 0, y: 0 };

  private limitar = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  private distancia() {
    const [a, b] = [...this.dedos.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
  private ajustar(stage: HTMLElement) {
    const r = stage.getBoundingClientRect();
    const mx = (r.width * (this.escala() - 1)) / 2;
    const my = (r.height * (this.escala() - 1)) / 2;
    this.tx.set(this.limitar(this.tx(), -mx, mx));
    this.ty.set(this.limitar(this.ty(), -my, my));
  }

  bajar(e: PointerEvent, stage: HTMLElement) {
    stage.setPointerCapture(e.pointerId);
    this.dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.dedos.size === 2) { this.dist0 = this.distancia(); this.escala0 = this.escala(); }
    this.ultimo = { x: e.clientX, y: e.clientY };
  }
  mover(e: PointerEvent, stage: HTMLElement) {
    if (!this.dedos.has(e.pointerId)) return;
    this.dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.dedos.size === 2 && this.dist0 > 0) {
      // PINCH: dos dedos
      this.escala.set(this.limitar(this.escala0 * (this.distancia() / this.dist0), 1, 5));
    } else if (this.dedos.size === 1 && this.escala() > 1) {
      // PAN: un dedo sobre la imagen acercada
      this.tx.update((v) => v + e.clientX - this.ultimo.x);
      this.ty.update((v) => v + e.clientY - this.ultimo.y);
    }
    this.ultimo = { x: e.clientX, y: e.clientY };
    this.ajustar(stage);
  }
  soltar(e: PointerEvent) { this.dedos.delete(e.pointerId); this.dist0 = 0; }
  doble(stage: HTMLElement) { this.escala.set(this.escala() > 1 ? 1 : 2.5); this.tx.set(0); this.ty.set(0); this.ajustar(stage); }
  rueda(e: WheelEvent, stage: HTMLElement) {
    if (!e.ctrlKey) return;
    e.preventDefault();
    this.escala.set(this.limitar(this.escala() * (e.deltaY < 0 ? 1.1 : 0.9), 1, 5));
    this.ajustar(stage);
  }
  reiniciar() { this.escala.set(1); this.tx.set(0); this.ty.set(0); }
}
