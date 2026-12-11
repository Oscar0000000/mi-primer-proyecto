import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
// UT3.6: registramos los iconos una sola vez para toda la app
import { addIcons } from 'ionicons';
import {
  add,
  calendarOutline,
  checkmarkCircle,
  chevronForward,
  gameController,
  informationCircleOutline,
  personCircleOutline,
  save,
  settingsOutline,
  star,
  starOutline,
  timeOutline,
  trash,
} from 'ionicons/icons';
import { SettingsService } from './services/settings.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  constructor(private settingsService: SettingsService) {
    addIcons({
      add,
      calendarOutline,
      checkmarkCircle,
      chevronForward,
      gameController,
      informationCircleOutline,
      personCircleOutline,
      save,
      settingsOutline,
      star,
      starOutline,
      timeOutline,
      trash,
    });
  }

  // UT4.12: al arrancar la app aplicamos los ajustes guardados
  async ngOnInit() {
    await this.cargarPreferencias();
  }

  private async cargarPreferencias() {
    const modoOscuro = await this.settingsService.getModoOscuro();
    this.settingsService.aplicarTema(modoOscuro);
  }
}
