// Imports básicos de Angular y Ionic
import { CommonModule } from '@angular/common'; // *ngIf y *ngFor
import { Component, ElementRef, ViewChild } from '@angular/core';
import type { AfterViewInit, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms'; // UT3.9: [(ngModel)]
import { RouterLink } from '@angular/router'; // UT4.6: routerLink
import {
  AlertController,
  AnimationController,
  IonAvatar,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCheckbox,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonImg,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonSkeletonText,
  IonTitle,
  IonToggle,
  IonToolbar,
  ToastController,
} from '@ionic/angular';
import type { Animation } from '@ionic/angular';

// Imports de nuestra aplicación
import { CabeceraRockstarComponent } from '../components/cabecera-rockstar/cabecera-rockstar.component';
import { MisionItemComponent } from '../components/mision-item/mision-item.component';
import type { Mision } from '../interfaces/mision';
import { MisionService } from '../services/mision.service';
import { CLAVE_NOMBRE_USUARIO, SettingsService } from '../services/settings.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  // Al ser standalone, importamos aquí todo lo que usamos en la plantilla
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonAvatar,
    IonImg,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonToggle,
    IonCheckbox,
    IonSkeletonText,
    MisionItemComponent,
    CabeceraRockstarComponent,
  ],
})
export class HomePage implements OnInit, AfterViewInit, OnDestroy {
  // UT4.4: los datos ya no viven aquí: los pide al servicio
  listaDeMisiones: Mision[] = [];

  // UT3.11: estado de carga para mostrar los skeletons
  cargando = true;
  private temporizadorCarga?: ReturnType<typeof setTimeout>;

  // UT4 reto, Mejora 1: saludo personalizado
  nombreUsuario = '';

  // UT3.9: modelo del formulario enlazado con [(ngModel)]
  nuevaMision = {
    titulo: '',
    juego: 'Grand Theft Auto V',
    esPrincipal: false,
  };

  juegosDisponibles: string[] = [
    'Grand Theft Auto V',
    'Grand Theft Auto: San Andreas',
    'Red Dead Redemption 2',
    'Max Payne 3',
    'L.A. Noire',
    'Bully',
  ];

  // UT3.12: animación de entrada de la tarjeta de perfil
  @ViewChild('perfilGrid', { read: ElementRef }) perfilGrid?: ElementRef<HTMLElement>;
  private animacion?: Animation;

  constructor(
    private misionService: MisionService,
    private settingsService: SettingsService,
    private toastController: ToastController,
    private alertController: AlertController,
    private animationCtrl: AnimationController,
  ) {}

  ngOnInit() {
    // Simulamos una carga de 2 segundos para ver los skeletons
    this.temporizadorCarga = setTimeout(() => {
      this.cargarMisiones();
      this.cargando = false;
    }, 2000);
  }

  // Ionic llama a este método cada vez que la página va a mostrarse
  // (también al volver desde Detalle o Ajustes), así refrescamos datos.
  async ionViewWillEnter() {
    if (!this.cargando) {
      this.cargarMisiones();
    }
    this.nombreUsuario = (await this.settingsService.get(CLAVE_NOMBRE_USUARIO)) || '';
  }

  ngAfterViewInit() {
    if (!this.perfilGrid) {
      return;
    }
    this.animacion = this.animationCtrl
      .create()
      .addElement(this.perfilGrid.nativeElement)
      .duration(800)
      .easing('ease-out')
      .fromTo('transform', 'translateX(-100px)', 'translateX(0px)')
      .fromTo('opacity', '0', '1');
    this.animacion.play();
  }

  ngOnDestroy() {
    clearTimeout(this.temporizadorCarga);
    this.animacion?.destroy();
  }

  get misionesCompletadas(): number {
    return this.listaDeMisiones.filter((m) => m.completada).length;
  }

  cargarMisiones() {
    this.listaDeMisiones = this.misionService.getMisiones();
  }

  // UT3.13 Mejora 4: primero pedimos confirmación con un alert
  async guardarMision() {
    if (this.nuevaMision.titulo.trim().length === 0) {
      await this.mostrarToast('Escribe un título para la misión', 'danger');
      return;
    }

    const alert = await this.alertController.create({
      header: 'Nueva misión',
      message: `¿Añadir "${this.nuevaMision.titulo.trim()}" a tu diario?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Aceptar',
          role: 'confirm',
          handler: () => {
            this.misionService.agregarMision(this.nuevaMision);
            this.nuevaMision = { titulo: '', juego: this.nuevaMision.juego, esPrincipal: false };
            this.cargarMisiones();
            // UT3.13: el toast solo aparece si el usuario acepta
            this.mostrarToast('Misión guardada', 'success');
          },
        },
      ],
    });
    await alert.present();
  }

  cambiarCompletada(mision: Mision, completada: boolean) {
    this.misionService.cambiarCompletada(mision.id, completada);
    this.cargarMisiones();
  }

  // Borrado al deslizar la tarjeta (UT3.12)
  eliminarMision(id: number) {
    this.misionService.eliminarMision(id);
    this.cargarMisiones();
    this.mostrarToast('Misión eliminada', 'medium');
  }

  trackPorId(_index: number, mision: Mision) {
    return mision.id;
  }

  private async mostrarToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
      color,
      buttons: ['OK'],
    });
    await toast.present();
  }
}
