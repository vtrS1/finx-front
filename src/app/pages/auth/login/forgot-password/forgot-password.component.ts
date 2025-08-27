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
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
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
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})
export class ForgotPasswordComponent implements OnInit {
  email: any;

  constructor(private route: Router, private authService: AuthService) {}

  ngOnInit() {
    this.email = this.authService.email;
  }

  goToLogin() {
    this.route.navigate(['']);
  }
}
