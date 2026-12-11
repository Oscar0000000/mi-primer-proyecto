import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomePage } from './home.page';
import { SettingsService } from '../services/settings.service';

// Sustituimos el servicio de ajustes para no depender de Ionic Storage en los tests
const settingsServiceFalso = {
  get: async () => null,
  set: async () => undefined,
  remove: async () => undefined,
};

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: SettingsService, useValue: settingsServiceFalso }],
    });
    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('empieza mostrando los skeletons', () => {
    expect(component.cargando).toBe(true);
  });

  it('carga las misiones desde el servicio', () => {
    component.cargarMisiones();
    expect(component.listaDeMisiones.length).toBeGreaterThan(0);
  });
});
