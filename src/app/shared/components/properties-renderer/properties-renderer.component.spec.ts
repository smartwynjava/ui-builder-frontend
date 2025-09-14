import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertiesRendererComponent } from './properties-renderer.component';

describe('PropertiesRendererComponent', () => {
  let component: PropertiesRendererComponent;
  let fixture: ComponentFixture<PropertiesRendererComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PropertiesRendererComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertiesRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
