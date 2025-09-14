import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SizeSectionComponent } from './size-section.component';

describe('SizeSectionComponent', () => {
  let component: SizeSectionComponent;
  let fixture: ComponentFixture<SizeSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SizeSectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SizeSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
