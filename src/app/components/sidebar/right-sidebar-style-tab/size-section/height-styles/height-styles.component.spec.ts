import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeightStylesComponent } from './height-styles.component';

describe('HeightStylesComponent', () => {
  let component: HeightStylesComponent;
  let fixture: ComponentFixture<HeightStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HeightStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeightStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
