import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignarMaterias } from './asignar-materias';

describe('AsignarMaterias', () => {
  let component: AsignarMaterias;
  let fixture: ComponentFixture<AsignarMaterias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsignarMaterias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignarMaterias);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
