import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadicalGradientStylesComponent } from './radical-gradient-styles.component';

describe('RadicalGradientStylesComponent', () => {
  let component: RadicalGradientStylesComponent;
  let fixture: ComponentFixture<RadicalGradientStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RadicalGradientStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RadicalGradientStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
