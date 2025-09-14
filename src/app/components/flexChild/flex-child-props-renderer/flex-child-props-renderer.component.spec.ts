import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexChildPropsRendererComponent } from './flex-child-props-renderer.component';

describe('FlexChildPropsRendererComponent', () => {
  let component: FlexChildPropsRendererComponent;
  let fixture: ComponentFixture<FlexChildPropsRendererComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FlexChildPropsRendererComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FlexChildPropsRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
