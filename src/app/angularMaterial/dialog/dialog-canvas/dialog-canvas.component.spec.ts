import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogCanvasComponent } from './dialog-canvas.component';

describe('DialogCanvasComponent', () => {
  let component: DialogCanvasComponent;
  let fixture: ComponentFixture<DialogCanvasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DialogCanvasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogCanvasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
