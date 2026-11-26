import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonFooter, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { homeOutline, carOutline, settingsOutline } from 'ionicons/icons';

/** Barra de pestañas inferior reutilizable (Inicio · Logística · Ajustes). */
@Component({
  selector: 'app-tab-bar',
  imports: [RouterLink, IonFooter, IonTabBar, IonTabButton, IonIcon, IonLabel],
  template: `
    <ion-footer>
      <ion-tab-bar>
        <ion-tab-button routerLink="/panel" routerDirection="root" [selected]="activa() === 'panel'"><ion-icon name="home-outline"></ion-icon><ion-label>Inicio</ion-label></ion-tab-button>
        <ion-tab-button routerLink="/logistica" routerDirection="root" [selected]="activa() === 'logistica'"><ion-icon name="car-outline"></ion-icon><ion-label>Logística</ion-label></ion-tab-button>
        <ion-tab-button routerLink="/ajustes" routerDirection="root" [selected]="activa() === 'ajustes'"><ion-icon name="settings-outline"></ion-icon><ion-label>Ajustes</ion-label></ion-tab-button>
      </ion-tab-bar>
    </ion-footer>
  `,
})
export class TabBarComponent {
  activa = input.required<'panel' | 'logistica' | 'ajustes'>();
  constructor() { addIcons({ homeOutline, carOutline, settingsOutline }); }
}
