import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CabeceraRockstarComponent } from './cabecera-rockstar.component';

describe('CabeceraRockstarComponent', () => {
  let component: CabeceraRockstarComponent;
  let fixture: ComponentFixture<CabeceraRockstarComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CabeceraRockstarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
