import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoordinateSelectorComponent } from './coordinate-selector.component';

describe('CoordinateSelectorComponent', () => {
  let component: CoordinateSelectorComponent;
  let fixture: ComponentFixture<CoordinateSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CoordinateSelectorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CoordinateSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
