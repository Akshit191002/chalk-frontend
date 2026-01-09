import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import {
  SocialAuthService,
  GoogleLoginProvider,
  FacebookLoginProvider
} from '@abacritt/angularx-social-login';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  errorMessage = '';
  successMessage = '';
  constructor(
    // private socialAuth: SocialAuthService,
    private auth: AuthService,
    private router: Router,
  ) { }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {
    this.auth.login({
      username: this.username,
      password: this.password,
      rememberMe: this.rememberMe
    }).subscribe({
      next: () => this.router.navigate(['/welcome']),
      error: err => this.errorMessage = err.error?.message || 'Login failed'
    });
  }

  // loginWithGoogle() {
  //   this.socialAuth.signIn(GoogleLoginProvider.PROVIDER_ID)
  //     .then(user => {
  //       this.auth.socialLogin('google', user.email!, user.idToken!)
  //         .subscribe(() => this.router.navigate(['/welcome']));
  //     });
  // }

  // loginWithFacebook() {
  //   this.socialAuth.signIn(FacebookLoginProvider.PROVIDER_ID)
  //     .then(user => {
  //       this.auth.socialLogin('facebook', user.email!, user.authToken!)
  //         .subscribe(() => this.router.navigate(['/welcome']));
  //     });
  // }

  // loginWithLinkedIn() {
  //   window.location.href =
  //     'http://localhost:3000/api/auth/linkedin';
  // }
}
