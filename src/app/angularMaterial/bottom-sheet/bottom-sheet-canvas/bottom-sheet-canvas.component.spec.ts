import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomSheetCanvasComponent } from './bottom-sheet-canvas.component';

describe('BottomSheetCanvasComponent', () => {
  let component: BottomSheetCanvasComponent;
  let fixture: ComponentFixture<BottomSheetCanvasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BottomSheetCanvasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BottomSheetCanvasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
