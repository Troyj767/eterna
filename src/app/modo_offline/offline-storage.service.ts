import { isPlatformBrowser } from '@angular/common';
import { computed, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { NetworkService } from '../detector_red/network.service';

export interface OfflineRecord {
  id: string;
  titulo: string;
  detalle: string;
  creadoEn: string;
  estado: 'pendiente' | 'sincronizado';
  sincronizadoEn?: string;
}

const STORAGE_KEY = 'registros';

function isOfflineRecord(value: unknown): value is OfflineRecord {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Partial<OfflineRecord>;
  return (
    typeof record.id === 'string' &&
    typeof record.titulo === 'string' &&
    typeof record.detalle === 'string' &&
    typeof record.creadoEn === 'string' &&
    (record.estado === 'pendiente' || record.estado === 'sincronizado')
  );
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : 'Error desconocido al acceder al almacenamiento.';
}

@Injectable({ providedIn: 'root' })
export class OfflineStorageService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  // INTEGRACIÓN: el estado de la red lo da el detector (@capacitor/network), no se duplica aquí.
  private readonly red = inject(NetworkService);
  private readonly storage = new Storage({ name: 'eterna', storeName: 'modo_offline' });
  private readonly initialized = this.storage.create().then(async () => {
    const stored: unknown = await this.storage.get(STORAGE_KEY);
    const records = Array.isArray(stored) ? stored.filter(isOfflineRecord) : [];
    this.records.set(records);
  });

  readonly records = signal<OfflineRecord[]>([]);
  // Mientras el detector consulta el estado inicial (status = null) se usa navigator.onLine.
  readonly networkOnline = computed(() => this.red.status()?.connected ?? (this.browser ? navigator.onLine : false));
  readonly simulateOffline = signal(false);
  readonly syncing = signal(false);
  readonly errorMessage = signal<string | null>(null);

  private syncInProgress = false;

  constructor() {
    this.initialized.catch((error: unknown) => this.errorMessage.set(errorText(error)));

    // INTEGRACIÓN detector ↔ modo offline: cada vez que la red (o la simulación) cambia
    // y hay conexión, se sincroniza solo lo pendiente.
    effect(() => {
      if (this.isOnline()) this.runAutomaticSync();
    });
  }

  isOnline(): boolean {
    return this.networkOnline() && !this.simulateOffline();
  }

  async saveRecord(titulo: string, detalle: string): Promise<OfflineRecord> {
    await this.initialized;
    const cleanTitle = titulo.trim();
    const cleanDetail = detalle.trim();
    if (!cleanTitle || !cleanDetail) {
      throw new Error('Completa el título y el detalle del registro.');
    }

    const record: OfflineRecord = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
      titulo: cleanTitle,
      detalle: cleanDetail,
      creadoEn: new Date().toISOString(),
      estado: 'pendiente',
    };
    const updated = [record, ...this.records()];
    await this.storage.set(STORAGE_KEY, updated);
    this.records.set(updated);
    this.errorMessage.set(null);
    return record;
  }

  async synchronizePending(): Promise<number> {
    await this.initialized;
    if (!this.isOnline() || this.syncInProgress) return 0;

    const pending = this.records().filter((record) => record.estado === 'pendiente');
    if (pending.length === 0) return 0;

    this.syncInProgress = true;
    this.syncing.set(true);
    try {
      const synchronizedAt = new Date().toISOString();
      const pendingIds = new Set(pending.map((record) => record.id));
      const updated = this.records().map((record) =>
        pendingIds.has(record.id)
          ? { ...record, estado: 'sincronizado' as const, sincronizadoEn: synchronizedAt }
          : record,
      );
      await this.storage.set(STORAGE_KEY, updated);
      this.records.set(updated);
      this.errorMessage.set(null);
      return pending.length;
    } finally {
      this.syncInProgress = false;
      this.syncing.set(false);
    }
  }

  setOfflineSimulation(enabled: boolean): void {
    this.simulateOffline.set(enabled);
    if (!enabled) this.runAutomaticSync();
  }

  private runAutomaticSync(): void {
    void this.synchronizePending().catch((error: unknown) => {
      this.errorMessage.set(errorText(error));
    });
  }
}
