import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexStylesComponent } from './flex-styles.component';

describe('FlexStylesComponent', () => {
  let component: FlexStylesComponent;
  let fixture: ComponentFixture<FlexStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FlexStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FlexStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
