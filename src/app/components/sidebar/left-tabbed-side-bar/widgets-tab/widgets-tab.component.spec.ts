import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { WidgetsTabComponent } from './widgets-tab.component';

describe('WidgetsTabComponent', () => {
  let component: WidgetsTabComponent;
  let fixture: ComponentFixture<WidgetsTabComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ WidgetsTabComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WidgetsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
