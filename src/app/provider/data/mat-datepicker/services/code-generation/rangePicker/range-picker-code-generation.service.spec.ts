import { TestBed } from '@angular/core/testing';

import { RangePickerCodeGenerationService } from './range-picker-code-generation.service';

describe('RangePickerCodeGenerationService', () => {
  let service: RangePickerCodeGenerationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RangePickerCodeGenerationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
