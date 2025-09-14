import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateViewportComponent } from './create-viewport.component';

describe('CreateViewportComponent', () => {
  let component: CreateViewportComponent;
  let fixture: ComponentFixture<CreateViewportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateViewportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateViewportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
