import { Injectable } from '@angular/core';
import { Mision } from '../interfaces/mision';

// UT4.3: el servicio es ahora el único dueño de los datos (principio de responsabilidad única).
// providedIn: 'root' => una sola instancia (singleton) compartida por todas las páginas.
@Injectable({
  providedIn: 'root',
})
export class MisionService {
  private listaDeMisiones: Mision[] = [
    {
      id: 1,
      titulo: 'El golpe a la joyería',
      juego: 'Grand Theft Auto V',
      fechaLanzamiento: new Date(2013, 8, 17),
      completada: true,
      esPrincipal: true,
      descripcion:
        'Michael, Franklin y Lester planean su primer gran golpe en Los Santos: vaciar la joyería Vangelico sin que salte la alarma.',
      imagen: 'https://placehold.co/600x300/000000/fcaf17?text=GTA+V',
    },
    {
      id: 2,
      titulo: 'Cazar el oso legendario',
      juego: 'Red Dead Redemption 2',
      fechaLanzamiento: new Date(2018, 9, 26),
      completada: false,
      esPrincipal: false,
      descripcion: 'Rastrea al oso legendario de Bharati Grizzlies siguiendo sus huellas por las montañas nevadas.',
      imagen: 'https://placehold.co/600x300/7a1c12/ffffff?text=RDR2',
    },
    {
      id: 3,
      titulo: 'Volver a Grove Street',
      juego: 'Grand Theft Auto: San Andreas',
      fechaLanzamiento: new Date(2004, 9, 26),
      completada: true,
      esPrincipal: true,
      descripcion:
        'CJ regresa a Los Santos tras la muerte de su madre y descubre que su antigua banda está en horas bajas.',
      imagen: 'https://placehold.co/600x300/1f6b2e/ffffff?text=San+Andreas',
    },
    {
      id: 4,
      titulo: 'Aprobar la clase de química',
      juego: 'Bully',
      fechaLanzamiento: new Date(2006, 9, 17),
      completada: false,
      esPrincipal: false,
      descripcion: 'Jimmy debe completar el minijuego de química para desbloquear nuevos objetos en Bullworth Academy.',
      imagen: 'https://placehold.co/600x300/1d3b6e/ffffff?text=Bully',
    },
    {
      id: 5,
      titulo: 'Huir de la favela de Nova Esperança',
      juego: 'Max Payne 3',
      fechaLanzamiento: new Date(2012, 4, 15),
      completada: false,
      esPrincipal: true,
      descripcion: 'Max persigue a los secuestradores de Fabiana por las calles de la favela de São Paulo.',
      imagen: 'https://placehold.co/600x300/333333/ffffff?text=Max+Payne+3',
    },
    {
      id: 6,
      titulo: 'Resolver el caso del pintalabios rojo',
      juego: 'L.A. Noire',
      fechaLanzamiento: new Date(2011, 4, 17),
      completada: false,
      esPrincipal: true,
      descripcion:
        'Cole Phelps investiga un asesinato en el Los Ángeles de 1947 interrogando sospechosos y buscando pistas.',
      imagen: 'https://placehold.co/600x300/5c4a2e/ffffff?text=L.A.+Noire',
    },
  ];

  constructor() {}

  // Devuelve una copia para que nadie modifique el array interno desde fuera
  getMisiones(): Mision[] {
    return [...this.listaDeMisiones];
  }

  // UT4.8: buscar una misión concreta por su id (para la página de detalle)
  getMisionPorId(id: number): Mision | undefined {
    return this.listaDeMisiones.find((m) => m.id === id);
  }

  agregarMision(datos: Pick<Mision, 'titulo' | 'juego' | 'esPrincipal'>): void {
    if (datos.titulo.trim().length === 0) {
      return;
    }
    const nueva: Mision = {
      id: Date.now(),
      titulo: datos.titulo.trim(),
      juego: datos.juego,
      esPrincipal: datos.esPrincipal,
      fechaLanzamiento: new Date(),
      completada: false,
      descripcion: 'Misión añadida por el jugador.',
    };
    this.listaDeMisiones.unshift(nueva);
  }

  // UT4 reto, Mejora 2: borrado desde la página de detalle
  eliminarMision(id: number): void {
    this.listaDeMisiones = this.listaDeMisiones.filter((m) => m.id !== id);
  }

  cambiarCompletada(id: number, completada: boolean): void {
    const mision = this.getMisionPorId(id);
    if (mision) {
      mision.completada = completada;
    }
  }
}
