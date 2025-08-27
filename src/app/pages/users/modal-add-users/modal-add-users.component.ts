import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  HostListener,
} from "@angular/core";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { DialogModule } from "primeng/dialog";
import { InputTextComponent } from "../../../shared/components/input-text/input-text.component";
import { MultiselectComponent } from "../../../shared/components/multiselect/multiselect.component";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { CheckboxModule } from "primeng/checkbox";
import { PButttonComponent } from "../../../shared/components/p-buttton/p-buttton.component";
import { HttpErrorResponse } from "@angular/common/http";
import { ToastService } from "../../../core/services/toast.service";
import { ProfileService } from "../../../core/services/profile.service";
import { CompanyService } from "../../../core/services/company.service";
import { IProfiles, IProfilesResponse } from "../../../core/models/ProfilesDTO";
import { CompanyDTO } from "../../../core/models/RegisterEnterpriseDTO";

import { UsersService } from "../../../core/services/users.service";
import { InputSwitchModule } from "primeng/inputswitch";
import { PasswordModule } from "primeng/password";
import { ICompany } from "../../../core/models/Company";
import { ISaveUser } from "../../../core/models/Users";
import {
  ModalPasswordComponent,
  PasswordData,
} from "../../../shared/components/modal-password/modal-password.component";

@Component({
  selector: "app-modal-add-users",
  standalone: true,
  imports: [
    DialogModule,
    ButtonModule,
    InputTextModule,
    InputTextComponent,
    MultiselectComponent,
    CheckboxModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    PButttonComponent,
    InputSwitchModule,
    PasswordModule,
    ModalPasswordComponent,
  ],
  templateUrl: "./modal-add-users.component.html",
  styleUrl: "./modal-add-users.component.scss",
})
export class ModalAddUsersComponent implements OnInit {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() userCreated = new EventEmitter<void>();

  currentStep = 1;

  private saving = false;

  showPasswordModal = false;
  manualPassword: string = "";

  profiles: any[] = [];

  companies: any[] = [];

  userForm = this.fb.group({
    name: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    selectedProfiles: [[], [Validators.required, this.minLengthArray(1)]],
    selectedCompanies: [[]],
    autoGeneratePassword: [false],
    password: [""],
    confirmPassword: [""],
  });

  minLengthArray(min: number) {
    return (control: any) => {
      if (control.value && control.value.length >= min) return null;
      return {
        minLengthArray: {
          requiredLength: min,
          actualLength: control.value ? control.value.length : 0,
        },
      };
    };
  }

  constructor(
    private fb: FormBuilder,
    private toastService: ToastService,
    private profileService: ProfileService,
    private companyService: CompanyService,
    private usersService: UsersService
  ) {}

  ngOnInit(): void {
    this.getProfiles();
    this.getCompanies();
  }

  getProfiles(): void {
    this.profileService.getProfiles().subscribe((profiles) => {
      this.profiles = profiles.data.content.map((profile: any) => ({
        id: profile.id,
        name: profile.name,
        value: profile.id,
      }));
    });
  }

  getCompanies(): void {
    this.companyService.getListCompanys().subscribe({
      next: (response) => {
        this.companies = response.data.map((company: ICompany) => ({
          id: company.id,
          companyName: company.commercialName,
          status: company.inProcess,
          value: company.id,
        }));
      },
      error: (error) => {
        this.toastService.error("Erro ao carregar empresas");
      },
    });
  }

  get passwordsMatch(): boolean {
    const password = this.userForm.get("password")?.value;
    const confirmPassword = this.userForm.get("confirmPassword")?.value;
    return !password || !confirmPassword || password === confirmPassword;
  }

  get isStep1Valid(): boolean {
    const nameValid = this.userForm.get("name")?.valid ?? false;
    const emailValid = this.userForm.get("email")?.valid ?? false;

    return nameValid && emailValid;
  }

  get isStep2Valid(): boolean {
    return this.userForm.get("selectedProfiles")?.valid ?? false;
  }

  get isStep3Valid(): boolean {
    if (this.userForm.get("autoGeneratePassword")?.value) {
      return true;
    }
    const password = this.userForm.get("password")?.value;
    const confirmPassword = this.userForm.get("confirmPassword")?.value;
    return !!(
      password &&
      confirmPassword &&
      password === confirmPassword &&
      password.length >= 8
    );
  }

  get hasMinLength(): boolean {
    const password = this.userForm.get("password")?.value || "";
    return password.length >= 8;
  }

  get hasUpperLower(): boolean {
    const password = this.userForm.get("password")?.value || "";
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    return hasUpper && hasLower;
  }

  get hasNumbers(): boolean {
    const password = this.userForm.get("password")?.value || "";
    return /\d/.test(password);
  }

  get hasSymbols(): boolean {
    const password = this.userForm.get("password")?.value || "";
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

  nextStep(): void {
    if (this.currentStep === 1 && this.isStep1Valid) {
      this.currentStep = 2;
    } else if (this.currentStep === 2 && this.isStep2Valid) {
      const autoGenerate = this.userForm.get("autoGeneratePassword")?.value;
      if (!autoGenerate) {
        this.currentStep = 3;
      } else {
        this.saveUser();
      }
    }
  }

  previousStep(): void {
    if (this.currentStep === 2) {
      this.currentStep = 1;
    } else if (this.currentStep === 3) {
      this.currentStep = 2;
    }
  }

  async salvar(): Promise<void> {
    if (this.currentStep === 3 && this.isStep3Valid) {
      this.saveUser();
    } else if (!this.isStep2Valid) {
      this.toastService.error("Selecione pelo menos um perfil de acesso");
    } else if (this.currentStep === 3 && !this.isStep3Valid) {
      this.toastService.error("Preencha todos os campos de senha corretamente");
    } else {
      this.toastService.error("Preencha todos os campos obrigatórios");
    }
  }

  onPasswordCreated(passwordData: PasswordData): void {
    this.manualPassword = passwordData.password;
    this.showPasswordModal = false;
  }

  private saveUser(): void {
    if (this.saving) {
      return;
    }

    this.saving = true;

    try {
      const selectedProfiles =
        this.userForm.get("selectedProfiles")?.value || [];
      const selectedCompanies =
        this.userForm.get("selectedCompanies")?.value || [];

      const userData: ISaveUser = {
        name: this.userForm.value.name!,
        email: this.userForm.value.email!,
        status: "ACTIVE",
        profileIds: selectedProfiles,
        generatedPassword: this.userForm.value.autoGeneratePassword!,
      };

      const manualPassword = this.userForm.get("password")?.value;
      if (manualPassword && !this.userForm.value.autoGeneratePassword) {
        userData.password = manualPassword;
      }

      if (selectedCompanies.length > 0) {
        userData.companyIds = selectedCompanies;
      }

      this.usersService.SaveUser(userData).subscribe({
        next: (response: any) => {
          this.toastService.success("Usuário criado com sucesso!");
          this.userCreated.emit();
          this.fecharModal();
          this.saving = false;
        },
        error: (error: any) => {
          this.toastService.error(
            error.error.error.message || "Erro ao criar usuário"
          );

          this.saving = false;
        },
      });
    } catch (error) {
      this.toastService.error("Erro ao processar dados do usuário");
      this.saving = false;
    }
  }

  fecharModal(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.userForm.reset();
    this.currentStep = 1;
    this.showPasswordModal = false;
    this.manualPassword = "";
    this.saving = false;
  }

  @HostListener("document:keydown.escape", ["$event"])
  onEscapeKey(event: KeyboardEvent): void {
    if (this.visible) {
      this.fecharModal();
    }
  }
}
