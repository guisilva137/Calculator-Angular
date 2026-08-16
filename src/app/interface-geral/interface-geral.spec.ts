import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterfaceGeral } from './interface-geral';

describe('InterfaceGeral', () => {
  let component: InterfaceGeral;
  let fixture: ComponentFixture<InterfaceGeral>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterfaceGeral],
    }).compileComponents();

    fixture = TestBed.createComponent(InterfaceGeral);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
