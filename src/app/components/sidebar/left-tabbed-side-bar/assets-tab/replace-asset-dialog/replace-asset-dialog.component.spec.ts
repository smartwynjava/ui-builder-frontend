import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReplaceAssetDialogComponent } from './replace-asset-dialog.component';

describe('ReplaceAssetDialogComponent', () => {
  let component: ReplaceAssetDialogComponent;
  let fixture: ComponentFixture<ReplaceAssetDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReplaceAssetDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReplaceAssetDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
