import { Component } from '@angular/core';
import { IonApp, IonSplitPane, IonRouterOutlet } from '@ionic/angular/standalone';
import { MenuComponent } from './menu/menu.component';

@Component({
  selector: 'app-root',
  imports: [IonApp, IonSplitPane, IonRouterOutlet, MenuComponent],
  template: `
    <ion-app>
      <!-- ion-split-pane: en tablet o pantalla ancha (≥ 992 px) el menú queda fijo a la izquierda -->
      <ion-split-pane contentId="main-content" when="lg">
        <app-menu></app-menu>
        <ion-router-outlet id="main-content"></ion-router-outlet>
      </ion-split-pane>
    </ion-app>
  `,
})
export class App {}
