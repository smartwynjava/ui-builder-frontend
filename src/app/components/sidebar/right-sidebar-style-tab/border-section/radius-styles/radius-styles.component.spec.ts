import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadiusStylesComponent } from './radius-styles.component';

describe('RadiusStylesComponent', () => {
  let component: RadiusStylesComponent;
  let fixture: ComponentFixture<RadiusStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RadiusStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RadiusStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
