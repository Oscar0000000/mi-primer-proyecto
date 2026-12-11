import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  AlertController,
  IonBackButton,
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
  ToastController,
} from '@ionic/angular';
import { Mision } from '../../interfaces/mision';
import { MisionService } from '../../services/mision.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonBadge,
    IonList,
    IonItem,
    IonLabel,
  ],
})
export class DetallePage implements OnInit {
  mision: Mision | undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private misionService: MisionService,
    private alertController: AlertController,
    private toastController: ToastController,
  ) {}

  // UT4.8: leemos el parámetro :id de la URL
  ngOnInit() {
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    this.mision = id ? this.misionService.getMisionPorId(Number(id)) : undefined;

    // UT4 reto, Mejora 5: si el id no existe, volvemos a Home con un aviso
    if (!this.mision) {
      this.mostrarToast('Elemento no encontrado', 'danger');
      this.router.navigate(['/home'], { replaceUrl: true });
    }
  }

  cambiarCompletada() {
    if (!this.mision) {
      return;
    }
    this.misionService.cambiarCompletada(this.mision.id, !this.mision.completada);
  }

  // UT4 reto, Mejoras 2 y 4: confirmar antes de borrar y volver a la lista
  async confirmarEliminar() {
    if (!this.mision) {
      return;
    }
    const mision = this.mision;
    const alert = await this.alertController.create({
      header: 'Eliminar misión',
      message: `¿Seguro que quieres eliminar "${mision.titulo}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Aceptar',
          role: 'destructive',
          handler: () => {
            this.misionService.eliminarMision(mision.id);
            this.mostrarToast('Misión eliminada', 'medium');
            this.router.navigate(['/home']);
          },
        },
      ],
    });
    await alert.present();
  }

  private async mostrarToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
      color,
    });
    await toast.present();
  }
}
