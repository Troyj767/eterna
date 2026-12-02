import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonTitle,
  IonToggle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cloudDoneOutline, cloudOfflineOutline, saveOutline, syncOutline } from 'ionicons/icons';
import { AvisosService } from '../shared/avisos.service';
import { OfflineStorageService } from './offline-storage.service';

@Component({
  selector: 'app-modo-offline',
  templateUrl: './modo-offline.page.html',
  styleUrl: './modo-offline.page.scss',
  imports: [
    DatePipe,
    FormsModule,
    IonBadge,
    IonButton,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonMenuButton,
    IonTitle,
    IonToggle,
    IonToolbar,
  ],
})
export class ModoOfflinePage {
  readonly offlineStorage = inject(OfflineStorageService);
  private readonly avisos = inject(AvisosService);
  readonly pendienteCount = computed(
    () => this.offlineStorage.records().filter((record) => record.estado === 'pendiente').length,
  );
  titulo = '';
  detalle = '';
  readonly guardando = signal(false);

  constructor() {
    addIcons({ cloudDoneOutline, cloudOfflineOutline, saveOutline, syncOutline });
  }

  async guardar(): Promise<void> {
    if (this.guardando()) return;
    this.guardando.set(true);
    try {
      await this.offlineStorage.saveRecord(this.titulo, this.detalle);
      this.titulo = '';
      this.detalle = '';
      if (this.offlineStorage.isOnline()) {
        await this.offlineStorage.synchronizePending();
        await this.avisos.toast('Registro guardado y sincronizado');
      } else {
        await this.avisos.toast('Registro guardado localmente');
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo guardar el registro localmente.';
      this.offlineStorage.errorMessage.set(message);
    } finally {
      this.guardando.set(false);
    }
  }

  async sincronizarAhora(): Promise<void> {
    try {
      const synchronized = await this.offlineStorage.synchronizePending();
      if (synchronized > 0) {
        await this.avisos.toast(`${synchronized} registro(s) sincronizado(s) localmente`);
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo completar la sincronización local.';
      this.offlineStorage.errorMessage.set(message);
    }
  }

  cambiarSimulacion(offline: boolean): void {
    this.offlineStorage.setOfflineSimulation(offline);
  }
}
