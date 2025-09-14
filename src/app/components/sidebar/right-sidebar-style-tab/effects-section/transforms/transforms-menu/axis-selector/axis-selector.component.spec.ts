import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AxisSelectorComponent } from './axis-selector.component';

describe('AxisSelectorComponent', () => {
  let component: AxisSelectorComponent;
  let fixture: ComponentFixture<AxisSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AxisSelectorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AxisSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
