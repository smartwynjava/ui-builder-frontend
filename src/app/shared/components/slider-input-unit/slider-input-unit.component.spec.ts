import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SliderInputUnitComponent } from './slider-input-unit.component';

describe('SliderInputUnitComponent', () => {
  let component: SliderInputUnitComponent;
  let fixture: ComponentFixture<SliderInputUnitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SliderInputUnitComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SliderInputUnitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
