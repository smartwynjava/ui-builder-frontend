import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AngleSelectorComponent } from './angle-selector.component';

describe('AngleSelectorComponent', () => {
  let component: AngleSelectorComponent;
  let fixture: ComponentFixture<AngleSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AngleSelectorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AngleSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
