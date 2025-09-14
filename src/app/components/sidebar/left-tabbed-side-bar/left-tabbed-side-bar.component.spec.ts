import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { LeftTabbedSideBarComponent } from './left-tabbed-side-bar.component';

describe('LeftTabbedSideBarComponent', () => {
  let component: LeftTabbedSideBarComponent;
  let fixture: ComponentFixture<LeftTabbedSideBarComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ LeftTabbedSideBarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LeftTabbedSideBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
