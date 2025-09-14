import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImgSourceComponent } from './img-source.component';

describe('ImgSourceComponent', () => {
  let component: ImgSourceComponent;
  let fixture: ComponentFixture<ImgSourceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImgSourceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImgSourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
