import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PagesTabComponent } from './pages-tab.component';

describe('PagesTabComponent', () => {
  let component: PagesTabComponent;
  let fixture: ComponentFixture<PagesTabComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PagesTabComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PagesTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
