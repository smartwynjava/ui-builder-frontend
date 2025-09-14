import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextShadowStylesComponent } from './text-shadow-styles.component';

describe('TextShadowStylesComponent', () => {
  let component: TextShadowStylesComponent;
  let fixture: ComponentFixture<TextShadowStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TextShadowStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TextShadowStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
