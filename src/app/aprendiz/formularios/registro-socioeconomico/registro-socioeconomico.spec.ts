import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroSocioeconomico } from './registro-socioeconomico';

describe('RegistroSocioeconomico', () => {
  let component: RegistroSocioeconomico;
  let fixture: ComponentFixture<RegistroSocioeconomico>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroSocioeconomico],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroSocioeconomico);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
