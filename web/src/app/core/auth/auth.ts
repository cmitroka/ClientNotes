import { Injectable, signal } from '@angular/core';

const TOKEN_KEY = 'clientnotes_demo_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly isLoggedIn = signal(!!sessionStorage.getItem(TOKEN_KEY));

  login(displayName = 'Demo User'): void {
    // Fake token — not a real JWT; fine for local demo
    sessionStorage.setItem(TOKEN_KEY, `demo-token:${displayName}`);
    this.isLoggedIn.set(true);
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    this.isLoggedIn.set(false);
  }

  getToken(): string | null {
    return sessionStorage.getItem(TOKEN_KEY);
  }
}