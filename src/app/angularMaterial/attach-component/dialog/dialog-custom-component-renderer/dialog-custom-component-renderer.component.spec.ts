import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogCustomComponentRendererComponent } from './dialog-custom-component-renderer.component';

describe('DialogCustomComponentRendererComponent', () => {
  let component: DialogCustomComponentRendererComponent;
  let fixture: ComponentFixture<DialogCustomComponentRendererComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DialogCustomComponentRendererComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogCustomComponentRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
