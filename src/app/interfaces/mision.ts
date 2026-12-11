export interface Mision {
  id: number;
  titulo: string;
  juego: string;
  fechaLanzamiento: Date;
  completada: boolean;
  esPrincipal: boolean; // UT2 Mejora 1: misión de la historia principal o secundaria
  descripcion?: string; // UT4 reto: datos extra para la página de detalle
  imagen?: string; // UT4 reto: imagen que se muestra en el detalle
}
