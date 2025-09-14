import { TestBed } from '@angular/core/testing';

import { GlobalStylesOverlayPanelService } from './global-styles-overlay-panel.service';

describe('GlobalStylesOverlayPanelService', () => {
  let service: GlobalStylesOverlayPanelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GlobalStylesOverlayPanelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
