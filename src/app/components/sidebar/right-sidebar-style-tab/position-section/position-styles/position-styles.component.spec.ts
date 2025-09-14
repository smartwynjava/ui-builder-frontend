import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PositionStylesComponent } from './position-styles.component';

describe('PositionStylesComponent', () => {
  let component: PositionStylesComponent;
  let fixture: ComponentFixture<PositionStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PositionStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PositionStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
