import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth';

describe('Auth', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should login', () => {
    service.login('Demo User');
    expect(service.isLoggedIn()).toBe(true);
  });
  it('should logout', () => {
    service.logout();
    expect(service.isLoggedIn()).toBe(false);
  });
});
