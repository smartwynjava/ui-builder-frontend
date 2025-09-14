import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BorderStylesComponent } from './border-styles.component';

describe('BorderStylesComponent', () => {
  let component: BorderStylesComponent;
  let fixture: ComponentFixture<BorderStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BorderStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BorderStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
