import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RightSidebarPropertyTabComponent } from './right-sidebar-property-tab.component';

describe('RightSidebarPropertyTabComponent', () => {
  let component: RightSidebarPropertyTabComponent;
  let fixture: ComponentFixture<RightSidebarPropertyTabComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RightSidebarPropertyTabComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RightSidebarPropertyTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
