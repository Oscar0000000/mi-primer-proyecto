import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cabecera-rockstar',
  templateUrl: './cabecera-rockstar.component.html',
  styleUrls: ['./cabecera-rockstar.component.scss'],
  standalone: true,
  imports: [],
})
export class CabeceraRockstarComponent {
  @Input() titulo: string = 'Diario de Misiones';
  @Input() subtitulo: string = 'Rockstar Games';

  constructor() {}
}
