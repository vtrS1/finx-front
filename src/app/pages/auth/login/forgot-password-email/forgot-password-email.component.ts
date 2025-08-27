import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { InputTextComponent } from '../../../../shared/components/input-text/input-text.component';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonsComponent } from '../../../../shared/components/buttons/buttons.component';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { passwordMatchValidator } from '../../../../utils/utils';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-forgot-password-email',
  standalone: true,
  imports: [
    CommonModule,
    InputTextComponent,
    FormsModule,
    ButtonsComponent,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
  ],
  templateUrl: './forgot-password-email.component.html',
  styleUrl: './forgot-password-email.component.scss',
})
export class ForgotPasswordEmailComponent {
  constructor(
    private fb: FormBuilder,
    private route: Router,
    private authService: AuthService,
    private toast: ToastService
  ) {}
  formGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  goToRegister() {
    this.route.navigate(['auth/register-email']);
  }

  goToForgotPassword() {
    this.authService.forgotPassword(this.formGroup.value.email!).subscribe({
      next: (res) => {
        this.authService.email = this.formGroup.value.email!;
        this.route.navigate(['forgot-password']);
      },
      error: (err) => {
        this.toast.error(err.error.error.message);
      },
    });
  }
}
