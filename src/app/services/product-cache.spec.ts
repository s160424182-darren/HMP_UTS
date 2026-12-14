import { TestBed } from '@angular/core/testing';
import { ProductCache } from './product-cache';

describe('ProductCache', () => {
  let service: ProductCache;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductCache);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
