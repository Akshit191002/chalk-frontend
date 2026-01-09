import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  username = '';
  password = '';

  showPassword = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private auth: AuthService,
    private cdr: ChangeDetectorRef
  ) { }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  signup() {
    this.errorMessage = '';
    this.successMessage = '';

    this.auth.signup({
      username: this.username,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.successMessage = res.message;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Something went wrong';
        this.cdr.detectChanges();
      }
    });
  }
}
