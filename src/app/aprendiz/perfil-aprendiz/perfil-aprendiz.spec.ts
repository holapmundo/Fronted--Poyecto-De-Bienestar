import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfilAprendiz } from './perfil-aprendiz';

describe('PerfilAprendiz', () => {
  let component: PerfilAprendiz;
  let fixture: ComponentFixture<PerfilAprendiz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfilAprendiz],
    }).compileComponents();

    fixture = TestBed.createComponent(PerfilAprendiz);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
