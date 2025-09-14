import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScaleAxisSelectorComponent } from './scale-axis-selector.component';

describe('ScaleAxisSelectorComponent', () => {
  let component: ScaleAxisSelectorComponent;
  let fixture: ComponentFixture<ScaleAxisSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScaleAxisSelectorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScaleAxisSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
