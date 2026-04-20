import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client-login',
  standalone: false,
  templateUrl: './client-login.page.html',
  styleUrls: ['./client-login.page.scss'],
})
export class ClientLoginPage {
  form: FormGroup;
  loading = false;
  errorMsg = '';
  wrongRole = false;
  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get email() { return this.form.get('email'); }
  get password() { return this.form.get('password'); }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    this.wrongRole = false;
    // Se conectará a AuthService en integración de servicios
  }
}
