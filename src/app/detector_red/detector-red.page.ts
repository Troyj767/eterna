import { Component, inject } from '@angular/core';
import {
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cloudDoneOutline, cloudOfflineOutline } from 'ionicons/icons';
import type { ConnectionType } from '@capacitor/network';
import { NetworkService } from './network.service';

@Component({
  selector: 'app-detector-red',
  templateUrl: './detector-red.page.html',
  styleUrl: './detector-red.page.scss',
  imports: [
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonIcon,
    IonMenuButton,
    IonTitle,
    IonToolbar,
  ],
})
export class DetectorRedPage {
  readonly network = inject(NetworkService);

  constructor() {
    addIcons({ cloudDoneOutline, cloudOfflineOutline });
  }

  connectionTypeLabel(type: ConnectionType): string {
    switch (type) {
      case 'wifi':
        return 'Wi-Fi';
      case 'cellular':
        return 'Datos móviles';
      case 'none':
        return 'Ninguna';
      case 'unknown':
        return 'Desconocida';
    }
  }
}
