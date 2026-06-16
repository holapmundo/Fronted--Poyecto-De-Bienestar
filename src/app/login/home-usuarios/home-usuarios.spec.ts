import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeUsuarios } from './home-usuarios';

describe('HomeUsuarios', () => {
  let component: HomeUsuarios;
  let fixture: ComponentFixture<HomeUsuarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeUsuarios],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeUsuarios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
