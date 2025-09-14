import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidthStylesComponent } from './width-styles.component';

describe('WidthStylesComponent', () => {
  let component: WidthStylesComponent;
  let fixture: ComponentFixture<WidthStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WidthStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WidthStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
