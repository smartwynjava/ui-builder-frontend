import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlendingStyleComponent } from './blending-style.component';

describe('BlendingStyleComponent', () => {
  let component: BlendingStyleComponent;
  let fixture: ComponentFixture<BlendingStyleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BlendingStyleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BlendingStyleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
