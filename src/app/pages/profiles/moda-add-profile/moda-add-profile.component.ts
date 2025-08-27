import { CommonModule } from "@angular/common";
import { Component, OnInit, HostListener } from "@angular/core";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { DialogModule } from "primeng/dialog";
import { InputTextComponent } from "../../../shared/components/input-text/input-text.component";
import {
  FormBuilder,
  FormsModule,
  MaxLengthValidator,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { CheckboxModule } from "primeng/checkbox";
import { PButttonComponent } from "../../../shared/components/p-buttton/p-buttton.component";
import { HttpErrorResponse } from "@angular/common/http";
import { ProfileService } from "../../../core/services/profile.service";
import { ToastService } from "../../../core/services/toast.service";
import { RolesService } from "../../../core/services/roles.service";
import { IRoles } from "../../../core/models/Roles";
import { max } from "rxjs";
import { MultiselectComponent } from "../../../shared/components/multiselect/multiselect.component";

@Component({
  selector: "app-moda-add-profile",
  standalone: true,
  imports: [
    DialogModule,
    ButtonModule,
    InputTextModule,
    InputTextComponent,
    CheckboxModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    PButttonComponent,
    MultiselectComponent,
  ],
  templateUrl: "./moda-add-profile.component.html",
  styleUrl: "./moda-add-profile.component.scss",
})
export class ModaAddProfileComponent implements OnInit {
  visible = false;
  permissoes: IRoles[] = [];
  permissoesFiltradas: IRoles[] = [];
  selecionadas = new Set<number>();
  filtro = "";
  RolesSize: number = 0;
  perfilForm = this.fb.group({
    name: ["", Validators.required],
    selectedRoles: [[], Validators.required],
  });

  get selectedRolesForDisplay() {
    const selectedIds =
      (this.perfilForm.value.selectedRoles as unknown as number[]) || [];
    return this.permissoes.filter((permissao) =>
      selectedIds.includes(permissao.id)
    );
  }

  get addedPermissions() {
    return this.permissoes.filter((permissao) =>
      this.selecionadas.has(permissao.id)
    );
  }

  constructor(
    private fb: FormBuilder,
    private profileService: ProfileService,
    private ttService: ToastService,
    private rolesService: RolesService
  ) {}

  ngOnInit(): void {
    this.getRoles();
  }

  getRoles(): Promise<void> {
    return new Promise((resolve) => {
      this.rolesService.getRoles().subscribe((roles) => {
        this.permissoes = roles.data.content;
        this.permissoesFiltradas = [...this.permissoes];
        this.RolesSize = this.permissoes.length;
        resolve();
      });
    });
  }

  showDialog() {
    this.visible = true;
  }

  togglePermissao(permissao: IRoles) {
    if (this.selecionadas.has(permissao.id)) {
      this.selecionadas.delete(permissao.id);
    } else {
      this.selecionadas.add(permissao.id);
    }
  }

  buscarPermissoes() {
    const filtro = this.filtro.toLowerCase();
    this.permissoesFiltradas = this.permissoes.filter((p) =>
      p.name.toLowerCase().includes(filtro)
    );
  }

  criarPerfil() {
    const selectedRoles = this.perfilForm.value
      .selectedRoles as unknown as number[];
    if (!selectedRoles || selectedRoles.length === 0) return;

    const payload = {
      name: this.perfilForm.value.name!.trim(),
      rulesIds: selectedRoles,
    };

    this.profileService.saveProfile(payload).subscribe({
      next: (response) => {
        this.ttService.success("Perfil criado com sucesso:");
        this.perfilForm.reset();
      },
      error: (error: HttpErrorResponse) => {
        this.ttService.error(error.error?.message);
        this.perfilForm.reset();
      },
    });

    this.visible = false;
  }

  closeModal() {
    this.perfilForm.reset();
    this.visible = false;
  }

  onSearch(query: string) {
    this.filtro = query;
    this.buscarPermissoes();
  }

  limparSelecoes() {
    this.selecionadas.clear();
  }

  removeRole(roleId: number) {
    const currentRoles =
      (this.perfilForm.value.selectedRoles as unknown as number[]) || [];
    const updatedRoles = currentRoles.filter((id) => id !== roleId);
    this.perfilForm.patchValue({ selectedRoles: updatedRoles as any });
  }

  @HostListener("document:keydown.escape", ["$event"])
  onEscapeKey(event: KeyboardEvent): void {
    if (this.visible) {
      this.closeModal();
    }
  }
}
