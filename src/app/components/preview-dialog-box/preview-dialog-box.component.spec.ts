import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewDialogBoxComponent } from './preview-dialog-box.component';

describe('PreviewDialogBoxComponent', () => {
  let component: PreviewDialogBoxComponent;
  let fixture: ComponentFixture<PreviewDialogBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreviewDialogBoxComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PreviewDialogBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
