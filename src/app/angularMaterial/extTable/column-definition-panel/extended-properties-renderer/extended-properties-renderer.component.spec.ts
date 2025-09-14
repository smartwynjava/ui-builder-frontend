import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtendedPropertiesRendererComponent } from './extended-properties-renderer.component';

describe('ExtendedPropertiesRendererComponent', () => {
  let component: ExtendedPropertiesRendererComponent;
  let fixture: ComponentFixture<ExtendedPropertiesRendererComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExtendedPropertiesRendererComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExtendedPropertiesRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
