import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageStylesComponent } from './image-styles.component';

describe('ImageStylesComponent', () => {
  let component: ImageStylesComponent;
  let fixture: ComponentFixture<ImageStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImageStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImageStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
