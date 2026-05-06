import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormVoiture } from './form-voiture';

describe('FormVoiture', () => {
  let component: FormVoiture;
  let fixture: ComponentFixture<FormVoiture>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormVoiture]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormVoiture);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
