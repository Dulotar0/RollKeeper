import { TestBed } from '@angular/core/testing';
import { TxtService } from './txt-service';

describe('TxtService', () => {
  let service: TxtService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TxtService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
