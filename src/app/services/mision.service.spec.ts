import { TestBed } from '@angular/core/testing';

import { MisionService } from './mision.service';

describe('MisionService', () => {
  let service: MisionService;

  beforeEach(() => {
    service = TestBed.inject(MisionService);
  });

  it('devuelve una copia de la lista', () => {
    const lista = service.getMisiones();
    lista.pop();
    expect(service.getMisiones().length).toBe(lista.length + 1);
  });

  it('añade una misión al principio e ignora títulos vacíos', () => {
    const total = service.getMisiones().length;
    service.agregarMision({ titulo: '   ', juego: 'Bully', esPrincipal: false });
    expect(service.getMisiones().length).toBe(total);

    service.agregarMision({ titulo: 'Nueva', juego: 'Bully', esPrincipal: true });
    expect(service.getMisiones().length).toBe(total + 1);
    expect(service.getMisiones()[0].titulo).toBe('Nueva');
  });

  it('busca y elimina por id', () => {
    expect(service.getMisionPorId(1)?.titulo).toBe('El golpe a la joyería');
    service.eliminarMision(1);
    expect(service.getMisionPorId(1)).toBeUndefined();
  });
});
