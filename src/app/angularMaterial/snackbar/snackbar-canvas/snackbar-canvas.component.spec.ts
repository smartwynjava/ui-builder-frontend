import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SnackbarCanvasComponent } from './snackbar-canvas.component';

describe('SnackbarCanvasComponent', () => {
  let component: SnackbarCanvasComponent;
  let fixture: ComponentFixture<SnackbarCanvasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SnackbarCanvasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SnackbarCanvasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
