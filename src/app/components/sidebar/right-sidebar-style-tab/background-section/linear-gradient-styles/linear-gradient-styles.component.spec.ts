import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinearGradientStylesComponent } from './linear-gradient-styles.component';

describe('LinearGradientStylesComponent', () => {
  let component: LinearGradientStylesComponent;
  let fixture: ComponentFixture<LinearGradientStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LinearGradientStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LinearGradientStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
