import { Injectable, inject } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular/standalone';

/** Avisos (toast) y confirmaciones (alert) compartidos por todas las pantallas. */
@Injectable({ providedIn: 'root' })
export class AvisosService {
  private toastCtrl = inject(ToastController);
  private alertCtrl = inject(AlertController);

  async toast(message: string, color: string = 'dark') {
    const t = await this.toastCtrl.create({ message, duration: 1800, position: 'top', color });
    await t.present();
  }

  async confirmar(header: string, message: string, okText: string, onOk: () => void) {
    const a = await this.alertCtrl.create({
      header,
      message,
      buttons: [{ text: 'Cancelar', role: 'cancel' }, { text: okText, role: 'confirm', handler: onOk }],
    });
    await a.present();
  }
}
