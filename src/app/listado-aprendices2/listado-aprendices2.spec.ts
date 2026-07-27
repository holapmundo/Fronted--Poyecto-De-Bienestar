import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoAprendices2 } from './listado-aprendices2';

describe('ListadoAprendices2', () => {
  let component: ListadoAprendices2;
  let fixture: ComponentFixture<ListadoAprendices2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoAprendices2],
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoAprendices2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
