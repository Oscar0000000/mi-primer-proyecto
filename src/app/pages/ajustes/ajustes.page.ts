import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonTitle,
  IonToggle,
  IonToolbar,
  ToastController,
} from '@ionic/angular';
import { CLAVE_MODO_OSCURO, CLAVE_NOMBRE_USUARIO, SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.page.html',
  styleUrls: ['./ajustes.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonToggle,
    IonInput,
  ],
})
export class AjustesPage implements OnInit {
  modoOscuro = false;
  nombreUsuario = '';

  constructor(
    private settingsService: SettingsService,
    private toastController: ToastController,
  ) {}

  // UT4.12: al entrar leemos lo guardado en Ionic Storage
  async ngOnInit() {
    this.modoOscuro = await this.settingsService.getModoOscuro();
    this.nombreUsuario = (await this.settingsService.get(CLAVE_NOMBRE_USUARIO)) || '';
  }

  async cambiarModoOscuro() {
    await this.settingsService.set(CLAVE_MODO_OSCURO, this.modoOscuro);
    this.settingsService.aplicarTema(this.modoOscuro);
  }

  // UT4 reto, Mejora 1: guardar el nombre del jugador
  async guardarNombre() {
    const nombre = this.nombreUsuario.trim();
    if (nombre) {
      await this.settingsService.set(CLAVE_NOMBRE_USUARIO, nombre);
    } else {
      await this.settingsService.remove(CLAVE_NOMBRE_USUARIO);
    }
    const toast = await this.toastController.create({
      message: nombre ? `Nombre guardado: ${nombre}` : 'Nombre borrado',
      duration: 2000,
      color: 'success',
    });
    await toast.present();
  }
}
