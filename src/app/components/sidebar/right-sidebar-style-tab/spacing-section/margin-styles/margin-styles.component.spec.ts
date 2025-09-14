import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarginStylesComponent } from './margin-styles.component';

describe('MarginStylesComponent', () => {
  let component: MarginStylesComponent;
  let fixture: ComponentFixture<MarginStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarginStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarginStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
