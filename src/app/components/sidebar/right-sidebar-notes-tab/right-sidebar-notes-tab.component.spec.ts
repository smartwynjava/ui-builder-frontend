import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RightSidebarNotesTabComponent } from './right-sidebar-notes-tab.component';

describe('RightSidebarNotesTabComponent', () => {
  let component: RightSidebarNotesTabComponent;
  let fixture: ComponentFixture<RightSidebarNotesTabComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RightSidebarNotesTabComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RightSidebarNotesTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
