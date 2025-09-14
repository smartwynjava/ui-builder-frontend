import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropsArrComponent } from './props-arr.component';

describe('PropsArrComponent', () => {
  let component: PropsArrComponent;
  let fixture: ComponentFixture<PropsArrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PropsArrComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PropsArrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
