import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BorderSectionComponent } from './border-section.component';

describe('BorderSectionComponent', () => {
  let component: BorderSectionComponent;
  let fixture: ComponentFixture<BorderSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BorderSectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BorderSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
