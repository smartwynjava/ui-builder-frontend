import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StyleControlComponent } from './style-control.component';

describe('StyleControlComponent', () => {
  let component: StyleControlComponent;
  let fixture: ComponentFixture<StyleControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StyleControlComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StyleControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
