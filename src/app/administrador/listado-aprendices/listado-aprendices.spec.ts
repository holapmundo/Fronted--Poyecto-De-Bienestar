import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoAprendices } from './listado-aprendices';

describe('ListadoAprendices', () => {
  let component: ListadoAprendices;
  let fixture: ComponentFixture<ListadoAprendices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoAprendices],
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoAprendices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
