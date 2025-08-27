import { CommonModule } from "@angular/common";
import { Component, HostListener, OnInit } from "@angular/core";
import { InputTextComponent } from "../../../shared/components/input-text/input-text.component";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { ButtonsComponent } from "../../../shared/components/buttons/buttons.component";
import { Router } from "@angular/router";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { passwordMatchValidator } from "../../../utils/utils";
import { AuthService } from "../../../core/services/auth.service";
import { ToastService } from "../../../core/services/toast.service";

@Component({
  selector: "app-login",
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
  templateUrl: "./login.component.html",
})
export class LoginComponent {
  formGroup = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(8)]],
    keepConnected: [false],
  });

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private authService: AuthService,
    private toast: ToastService
  ) {}

  ngOnInit() {}

  @HostListener("window:keydown.enter", ["$event"])
  login() {
    if (this.formGroup.invalid) return;

    const { email, password, keepConnected } = this.formGroup.value;

    this.authService.setStoragePersistence(keepConnected!);

    this.authService.login(email!, password!).subscribe({
      next: (response) => {
        this.authService.setTokens(
          response.data.accessToken,
          response.data.refreshToken
        );
        this.authService.fetchUserInfo().subscribe({
          next: (userInfo) => {
            this.authService.setUserInfo(userInfo.data);
            this.route.navigate(["home"]);
          },
          error: (error) => {
            this.toast.error(error.error.error.message);
          },
        });
      },
      error: (error) => {
        this.toast.error(error.error.error.message);
      },
    });
  }

  goToRegister() {
    this.route.navigate(["auth/register-email"]);
  }

  goToForgotPassword() {
    this.route.navigate(["forgot-password-email"]);
  }
}
