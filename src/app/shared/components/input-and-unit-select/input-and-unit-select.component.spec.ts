import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputAndUnitSelectComponent } from './input-and-unit-select.component';

describe('InputAndUnitSelectComponent', () => {
  let component: InputAndUnitSelectComponent;
  let fixture: ComponentFixture<InputAndUnitSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InputAndUnitSelectComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InputAndUnitSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
