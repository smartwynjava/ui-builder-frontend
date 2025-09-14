import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AttchVariableModalComponent } from './attch-variable-modal.component';

describe('AttchVariableModalComponent', () => {
  let component: AttchVariableModalComponent;
  let fixture: ComponentFixture<AttchVariableModalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AttchVariableModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AttchVariableModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
