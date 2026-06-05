import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubirConvocatoria } from './subir-convocatoria';

describe('SubirConvocatoria', () => {
  let component: SubirConvocatoria;
  let fixture: ComponentFixture<SubirConvocatoria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubirConvocatoria],
    }).compileComponents();

    fixture = TestBed.createComponent(SubirConvocatoria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
