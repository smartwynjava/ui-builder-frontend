import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColorSelectionAndListComponent } from './color-selection-and-list.component';

describe('ColorSelectionAndListComponent', () => {
  let component: ColorSelectionAndListComponent;
  let fixture: ComponentFixture<ColorSelectionAndListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ColorSelectionAndListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ColorSelectionAndListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
