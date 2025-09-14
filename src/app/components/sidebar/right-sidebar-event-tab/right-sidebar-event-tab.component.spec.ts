import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RightSidebarEventTabComponent } from './right-sidebar-event-tab.component';

describe('RightSidebarEventTabComponent', () => {
  let component: RightSidebarEventTabComponent;
  let fixture: ComponentFixture<RightSidebarEventTabComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RightSidebarEventTabComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RightSidebarEventTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
