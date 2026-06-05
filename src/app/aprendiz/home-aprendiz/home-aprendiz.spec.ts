import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeAprendiz } from './home-aprendiz';

describe('HomeAprendiz', () => {
  let component: HomeAprendiz;
  let fixture: ComponentFixture<HomeAprendiz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeAprendiz],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeAprendiz);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
