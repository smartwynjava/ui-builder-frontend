import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildPerspectiveComponent } from './child-perspective.component';

describe('ChildPerspectiveComponent', () => {
  let component: ChildPerspectiveComponent;
  let fixture: ComponentFixture<ChildPerspectiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChildPerspectiveComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChildPerspectiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
