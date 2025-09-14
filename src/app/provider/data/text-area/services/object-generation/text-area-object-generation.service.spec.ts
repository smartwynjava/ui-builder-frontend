import { TestBed } from '@angular/core/testing';

import { TextAreaObjectGenerationService } from './text-area-object-generation.service';

describe('TextAreaObjectGenerationService', () => {
  let service: TextAreaObjectGenerationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TextAreaObjectGenerationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
