import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BorderSelectionIconsComponent } from './border-selection-icons.component';

describe('BorderSelectionIconsComponent', () => {
  let component: BorderSelectionIconsComponent;
  let fixture: ComponentFixture<BorderSelectionIconsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BorderSelectionIconsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BorderSelectionIconsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
