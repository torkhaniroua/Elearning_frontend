import { TestBed } from '@angular/core/testing';

import { GestUtilsateursService } from './gest-utilsateurs.service';

describe('GestUtilsateursService', () => {
  let service: GestUtilsateursService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GestUtilsateursService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
