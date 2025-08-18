import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signin.html',
  styleUrls: ['./signin.css']
})
export class SigninComponent {
  currentForm: 'login' | 'signup' | 'forgot' = 'login';

  // Example models
  loginData = { email: '', password: '' };
  signupData = { name: '', email: '', password: '' };
  forgotData = { email: '' };

  switchForm(form: 'login' | 'signup' | 'forgot') {
    this.currentForm = form;
  }

  onLogin() {
    console.log('Login Data:', this.loginData);
    alert('Login submitted!');
  }

  onSignup() {
    console.log('Signup Data:', this.signupData);
    alert('Signup submitted!');
  }

  onForgotPassword() {
    console.log('Forgot Password:', this.forgotData);
    alert('Password reset link sent!');
  }
}
