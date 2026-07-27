import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoAprendices } from './listado-aprendices';

event.target 

 as HTMLSelectElement;
    const ruta = selectElement.value;
    
    if (ruta) {
      this.router.navigate([ruta]);
    }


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
