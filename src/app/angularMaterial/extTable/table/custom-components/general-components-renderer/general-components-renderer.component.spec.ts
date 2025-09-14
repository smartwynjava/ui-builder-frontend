import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralComponentsRenderer } from './general-components-renderer.component';

describe('DroppableComponentComponent', () => {
  let component: GeneralComponentsRenderer;
  let fixture: ComponentFixture<GeneralComponentsRenderer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GeneralComponentsRenderer ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneralComponentsRenderer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
