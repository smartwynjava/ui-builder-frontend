import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleButtonSelectionComponent } from './toggle-button-selection.component';

describe('ToggleButtonSelectionComponent', () => {
  let component: ToggleButtonSelectionComponent;
  let fixture: ComponentFixture<ToggleButtonSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ToggleButtonSelectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ToggleButtonSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
