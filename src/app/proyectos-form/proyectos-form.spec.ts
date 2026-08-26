import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProyectoForm } from './proyectos-form';

describe('ProyectosForm', () => {
  let component: ProyectoForm;
  let fixture: ComponentFixture<ProyectoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProyectoForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ProyectoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
