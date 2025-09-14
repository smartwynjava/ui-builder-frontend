import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackdropFilterControlComponent } from './backdrop-filter-control.component';

describe('BackdropFilterControlComponent', () => {
  let component: BackdropFilterControlComponent;
  let fixture: ComponentFixture<BackdropFilterControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BackdropFilterControlComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BackdropFilterControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
