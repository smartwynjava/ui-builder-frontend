import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreakpointSelectionComponent } from './breakpoint-selection.component';

describe('BreakpointSelectionComponent', () => {
  let component: BreakpointSelectionComponent;
  let fixture: ComponentFixture<BreakpointSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BreakpointSelectionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreakpointSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
