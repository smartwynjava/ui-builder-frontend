import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectStylesComponent } from './object-styles.component';

describe('ObjectStylesComponent', () => {
  let component: ObjectStylesComponent;
  let fixture: ComponentFixture<ObjectStylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ObjectStylesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ObjectStylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
