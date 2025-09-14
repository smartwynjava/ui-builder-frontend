import { TestBed } from '@angular/core/testing';

import { TextareaCodeGenerationService } from './textarea-code-generation.service';

describe('TextareaCodeGenerationService', () => {
  let service: TextareaCodeGenerationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TextareaCodeGenerationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
