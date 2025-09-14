import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PositionSectionComponent } from './position-section.component';

describe('PositionSectionComponent', () => {
  let component: PositionSectionComponent;
  let fixture: ComponentFixture<PositionSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PositionSectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PositionSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
