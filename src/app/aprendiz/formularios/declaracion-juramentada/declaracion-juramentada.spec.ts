import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeclaracionJuramentada } from './declaracion-juramentada';

describe('DeclaracionJuramentada', () => {
  let component: DeclaracionJuramentada;
  let fixture: ComponentFixture<DeclaracionJuramentada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclaracionJuramentada],
    }).compileComponents();

    fixture = TestBed.createComponent(DeclaracionJuramentada);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
