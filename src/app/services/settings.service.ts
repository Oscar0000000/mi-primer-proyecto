import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

// Claves que guardamos en el dispositivo
export const CLAVE_MODO_OSCURO = 'modo_oscuro';
export const CLAVE_NOMBRE_USUARIO = 'nombre_usuario';

// UT4.11: envoltorio sobre Ionic Storage para guardar las preferencias del usuario
@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private _storage: Storage | null = null;

  constructor(private storage: Storage) {
    this.init();
  }

  async init(): Promise<void> {
    if (this._storage) {
      return;
    }
    this._storage = await this.storage.create();
  }

  public async set(key: string, value: any): Promise<void> {
    await this.init();
    await this._storage?.set(key, value);
  }

  public async get(key: string): Promise<any> {
    await this.init();
    return await this._storage?.get(key);
  }

  public async remove(key: string): Promise<void> {
    await this.init();
    await this._storage?.remove(key);
  }

  // Lee el modo oscuro guardado. Si el usuario nunca lo eligió, usamos el del sistema.
  async getModoOscuro(): Promise<boolean> {
    const guardado = await this.get(CLAVE_MODO_OSCURO);
    if (guardado === null || guardado === undefined) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return guardado === true;
  }

  // UT3.5 / UT4.12: aplica el tema añadiendo o quitando clases
  aplicarTema(esOscuro: boolean): void {
    // Paleta oscura de los componentes de Ionic (dark.class.css)
    document.documentElement.classList.toggle('ion-palette-dark', esOscuro);
    // Nuestros colores personalizados (variables.scss)
    document.body.classList.toggle('dark', esOscuro);
    document.body.classList.toggle('tema-claro', !esOscuro);
  }
}
