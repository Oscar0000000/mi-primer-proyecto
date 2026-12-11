import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, Output, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Mision } from '../../interfaces/mision';
// Componentes y controladores de Ionic que usamos en la plantilla
import {
  Gesture,
  GestureController,
  IonCard,
  IonCheckbox,
  IonIcon,
  IonItem,
  IonLabel,
  IonNote,
  IonThumbnail,
  IonImg,
} from '@ionic/angular';
// CommonModule para *ngIf, [class.tachado] y los pipes
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mision-item',
  templateUrl: './mision-item.component.html',
  styleUrls: ['./mision-item.component.scss'],
  standalone: true,
  imports: [CommonModule, IonCard, IonItem, IonCheckbox, IonLabel, IonIcon, IonNote, IonThumbnail, IonImg],
})
export class MisionItemComponent implements AfterViewInit, OnDestroy {
  // UT2 Mejora 4: el componente puede no recibir datos
  @Input() mision: Mision | undefined;

  // Avisamos al padre de los cambios: el padre habla con el servicio
  @Output() completadaCambiada = new EventEmitter<boolean>();
  @Output() eliminar = new EventEmitter<number>();

  // UT3.12: referencia a la tarjeta para el gesto de deslizar
  @ViewChild('card', { read: ElementRef }) card?: ElementRef<HTMLElement>;

  private gesture?: Gesture;
  private arrastrando = false;

  constructor(
    private gestureCtrl: GestureController,
    private router: Router,
  ) {}

  ngAfterViewInit() {
    if (!this.card) {
      return;
    }
    const el = this.card.nativeElement;
    this.gesture = this.gestureCtrl.create({
      el,
      gestureName: 'swipe-delete',
      threshold: 15,
      onStart: () => {
        this.arrastrando = true;
        el.style.transition = 'none';
      },
      onMove: (ev) => {
        // Solo permitimos deslizar hacia la izquierda
        if (ev.deltaX < 0) {
          el.style.transform = `translateX(${ev.deltaX}px)`;
        }
      },
      onEnd: (ev) => {
        el.style.transition = '0.2s ease-out';
        if (Math.abs(ev.deltaX) > el.offsetWidth * 0.4 && ev.deltaX < 0) {
          el.style.transform = 'translateX(-110%)';
          // Esperamos a que termine la animación antes de borrar
          setTimeout(() => this.eliminar.emit(this.mision?.id), 200);
        } else {
          // Vuelve a su sitio (quitamos el transform en línea para que funcione el :hover)
          el.style.transform = '';
        }
        // El "click" llega justo después de soltar: lo ignoramos
        setTimeout(() => (this.arrastrando = false), 50);
      },
    });
    this.gesture.enable(true);
  }

  ngOnDestroy() {
    this.gesture?.destroy();
  }

  // UT4.7: navegación programática con el servicio Router
  verDetalle() {
    if (this.mision && !this.arrastrando) {
      this.router.navigate(['/detalle', this.mision.id]);
    }
  }

  onCheckboxChange(event: CustomEvent) {
    this.completadaCambiada.emit(event.detail.checked);
  }
}
