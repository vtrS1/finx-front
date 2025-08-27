import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnInit,
  OnChanges,
  HostListener,
} from "@angular/core";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { DialogModule } from "primeng/dialog";
import { PasswordModule } from "primeng/password";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { ButtonsComponent } from "../buttons/buttons.component";

export interface PasswordData {
  password: string;
  confirmPassword: string;
}

@Component({
  selector: "app-modal-password",
  standalone: true,
  imports: [
    DialogModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ButtonsComponent,
  ],
  templateUrl: "./modal-password.component.html",
  styleUrl: "./modal-password.component.scss",
})
export class ModalPasswordComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() passwordCreated = new EventEmitter<PasswordData>();

  passwordForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.passwordForm = this.fb.group(
      {
        password: ["", [Validators.required, Validators.minLength(8)]],
        confirmPassword: ["", [Validators.required]],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  ngOnInit(): void {}

  ngOnChanges(): void {}

  passwordMatchValidator(group: FormGroup) {
    const password = group.get("password")?.value;
    const confirmPassword = group.get("confirmPassword")?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  get passwordsMatch(): boolean {
    return !this.passwordForm.hasError("passwordMismatch");
  }

  get isFormValid(): boolean {
    return this.passwordForm.valid;
  }

  // Verificações de força da senha
  get hasMinLength(): boolean {
    const password = this.passwordForm.get("password")?.value || "";
    return password.length >= 8;
  }

  get hasUpperLower(): boolean {
    const password = this.passwordForm.get("password")?.value || "";
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    return hasUpper && hasLower;
  }

  get hasNumbers(): boolean {
    const password = this.passwordForm.get("password")?.value || "";
    return /\d/.test(password);
  }

  get hasSymbols(): boolean {
    const password = this.passwordForm.get("password")?.value || "";
    return /[!@#$%^&*(),.?":{}|<>]/.test(password);
  }

  get passwordStrength(): string {
    const conditions = [
      this.hasMinLength,
      this.hasUpperLower,
      this.hasNumbers,
      this.hasSymbols,
    ];
    const fulfilledConditions = conditions.filter(Boolean).length;

    if (fulfilledConditions <= 1) return "fraca";
    if (fulfilledConditions <= 2) return "média";
    if (fulfilledConditions <= 3) return "forte";
    return "muito-forte";
  }

  salvar(): void {
    if (this.isFormValid) {
      const passwordData: PasswordData = {
        password: this.passwordForm.value.password,
        confirmPassword: this.passwordForm.value.confirmPassword,
      };
      this.passwordCreated.emit(passwordData);
      this.fecharModal();
    } else {
    }
  }

  fecharModal(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.passwordForm.reset();
  }

  @HostListener("document:keydown.escape", ["$event"])
  onEscapeKey(event: KeyboardEvent): void {
    if (this.visible) {
      this.fecharModal();
    }
  }
}
