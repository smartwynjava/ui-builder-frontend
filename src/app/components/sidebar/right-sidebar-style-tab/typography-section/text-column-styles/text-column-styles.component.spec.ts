import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextColumnStylesComponent } from './text-column-styles.component';

describe('TextColumnStylesComponent', () => {
  let component: TextColumnStylesComponent;
  let fixture: ComponentFixture<TextColumnStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TextColumnStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TextColumnStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
