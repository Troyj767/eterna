import { Injectable, signal } from '@angular/core';
import { Network, type ConnectionStatus } from '@capacitor/network';

@Injectable({ providedIn: 'root' })
export class NetworkService {
  readonly status = signal<ConnectionStatus | null>(null);
  readonly errorMessage = signal<string | null>(null);

  constructor() {
    void this.initialize();
  }

  private async initialize(): Promise<void> {
    let receivedStatusChange = false;

    try {
      await Network.addListener('networkStatusChange', (status) => {
        receivedStatusChange = true;
        this.status.set(status);
        this.errorMessage.set(null);
      });
    } catch (error) {
      this.errorMessage.set(this.errorText(error, 'No se pudo escuchar los cambios de red.'));
    }

    try {
      const status = await Network.getStatus();
      if (!receivedStatusChange) {
        this.status.set(status);
      }
    } catch (error) {
      this.errorMessage.set(this.errorText(error, 'No se pudo consultar el estado de la red.'));
    }
  }

  private errorText(error: unknown, fallback: string): string {
    return error instanceof Error ? error.message : fallback;
  }
}
