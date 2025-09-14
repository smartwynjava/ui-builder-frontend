import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RightSidebarStyleTabComponent } from './right-sidebar-style-tab.component';

describe('RightSidebarStyleTabComponent', () => {
  let component: RightSidebarStyleTabComponent;
  let fixture: ComponentFixture<RightSidebarStyleTabComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RightSidebarStyleTabComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RightSidebarStyleTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
