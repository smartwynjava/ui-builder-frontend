import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttachComponentSelectionListComponent } from './attach-component-selection-list.component';

describe('AttachComponentSelectionListComponent', () => {
  let component: AttachComponentSelectionListComponent;
  let fixture: ComponentFixture<AttachComponentSelectionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AttachComponentSelectionListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttachComponentSelectionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
