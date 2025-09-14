import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttachComponentComponent } from './attach-component.component';

describe('AttachComponentComponent', () => {
  let component: AttachComponentComponent;
  let fixture: ComponentFixture<AttachComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AttachComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttachComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
