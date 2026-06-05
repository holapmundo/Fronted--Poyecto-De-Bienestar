import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActaCompromiso } from './acta-compromiso';

describe('ActaCompromiso', () => {
  let component: ActaCompromiso;
  let fixture: ComponentFixture<ActaCompromiso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActaCompromiso],
    }).compileComponents();

    fixture = TestBed.createComponent(ActaCompromiso);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
