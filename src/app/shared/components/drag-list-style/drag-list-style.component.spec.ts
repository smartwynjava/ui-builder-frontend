import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DragListStyleComponent } from './drag-list-style.component';

describe('DragListStyleComponent', () => {
  let component: DragListStyleComponent;
  let fixture: ComponentFixture<DragListStyleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DragListStyleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DragListStyleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
