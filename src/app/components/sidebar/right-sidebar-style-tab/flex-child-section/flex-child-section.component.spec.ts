import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexChildSectionComponent } from './flex-child-section.component';

describe('FlexChildSectionComponent', () => {
  let component: FlexChildSectionComponent;
  let fixture: ComponentFixture<FlexChildSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FlexChildSectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FlexChildSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
