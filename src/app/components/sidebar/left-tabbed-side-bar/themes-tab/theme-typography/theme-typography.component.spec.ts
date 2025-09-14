import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeTypographyComponent } from './theme-typography.component';

describe('ThemeTypographyComponent', () => {
  let component: ThemeTypographyComponent;
  let fixture: ComponentFixture<ThemeTypographyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ThemeTypographyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ThemeTypographyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
