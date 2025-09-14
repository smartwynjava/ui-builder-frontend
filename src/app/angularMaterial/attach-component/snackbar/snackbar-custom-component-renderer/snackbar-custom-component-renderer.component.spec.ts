import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SnackbarCustomComponentRendererComponent } from './snackbar-custom-component-renderer.component';

describe('SnackbarCustomComponentRendererComponent', () => {
  let component: SnackbarCustomComponentRendererComponent;
  let fixture: ComponentFixture<SnackbarCustomComponentRendererComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SnackbarCustomComponentRendererComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SnackbarCustomComponentRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
