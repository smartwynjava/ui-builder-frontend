import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomSheetCustomComponentRendererComponent } from './bottom-sheet-custom-component-renderer.component';

describe('BottomSheetCustomComponentRendererComponent', () => {
  let component: BottomSheetCustomComponentRendererComponent;
  let fixture: ComponentFixture<BottomSheetCustomComponentRendererComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BottomSheetCustomComponentRendererComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BottomSheetCustomComponentRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
