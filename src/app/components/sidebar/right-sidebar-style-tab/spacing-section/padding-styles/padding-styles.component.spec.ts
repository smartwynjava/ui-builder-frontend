import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaddingStylesComponent } from './padding-styles.component';

describe('PaddingStylesComponent', () => {
  let component: PaddingStylesComponent;
  let fixture: ComponentFixture<PaddingStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaddingStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaddingStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
