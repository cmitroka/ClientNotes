import { Component } from '@angular/core';
import { AuthService } from '../../core/auth/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private authService: AuthService, private router: Router) {}

  signIn() {
    this.authService.login('Demo User');
    this.router.navigate(['/clients']);
  }
}
