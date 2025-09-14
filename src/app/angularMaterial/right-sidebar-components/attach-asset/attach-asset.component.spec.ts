import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttachAssetComponent } from './attach-asset.component';

describe('AttachAssetComponent', () => {
  let component: AttachAssetComponent;
  let fixture: ComponentFixture<AttachAssetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AttachAssetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AttachAssetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
