import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputUnitComponent } from './input-unit.component';

describe('InputUnitComponent', () => {
  let component: InputUnitComponent;
  let fixture: ComponentFixture<InputUnitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InputUnitComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InputUnitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
