import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MateriasProfesor } from './materias-profesor';

describe('MateriasProfesor', () => {
  let component: MateriasProfesor;
  let fixture: ComponentFixture<MateriasProfesor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MateriasProfesor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MateriasProfesor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
