import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeftSidebarThemeComponent } from './left-sidebar-theme.component';

describe('LeftSidebarThemeComponent', () => {
  let component: LeftSidebarThemeComponent;
  let fixture: ComponentFixture<LeftSidebarThemeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeftSidebarThemeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeftSidebarThemeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
