import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormFieldIconComponent } from './form-field-icon.component';

describe('FormFieldIconComponent', () => {
  let component: FormFieldIconComponent;
  let fixture: ComponentFixture<FormFieldIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormFieldIconComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormFieldIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
