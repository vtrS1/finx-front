import { Component, OnInit, signal, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SidebarComponent } from "../../shared/components/sidebar/sidebar.component";
import { TopbarComponent } from "../../shared/components/topbar/topbar.component";
import { ButtonsComponent } from "../../shared/components/buttons/buttons.component";
import { PButttonComponent } from "../../shared/components/p-buttton/p-buttton.component";
import { ModaAddProfileComponent } from "./moda-add-profile/moda-add-profile.component";
import { IProfilesResponse } from "../../core/models/ProfilesDTO";
import { IUser } from "../../core/models/Users";
import { PageData, TablePagination } from "../../core/models/Pagination";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import {
  ColumnDef,
  TableComponent,
} from "../../shared/components/table/table.component";
import { ProfileService } from "../../core/services/profile.service";
import { UsersService } from "../../core/services/users.service";
import { InputSearchComponent } from "../../shared/components/input-search/input-search.component";
import { DropdownModule } from "primeng/dropdown";
import { ToastService } from "../../core/services/toast.service";
import { debounceTime } from "rxjs";
import { Router } from "@angular/router";
import { CanAccessDirective } from "../../shared/directives/can-access.directive";
import { AuthService } from "../../core/services/auth.service";

// Interface para dados mapeados/transformados
interface MappedProfile {
  id: number; // Adicionado o campo id
  name: string;
  rules: string; // Transformado de string[] para string
  status: boolean;
  displayStatus?: string;
  rulesCount?: number;
  formattedName?: string;
}

// Interface para usuários mapeados
interface MappedUser {
  id: number;
  name: string;
  email: string;
  status: boolean;
  lastLogin: string;
  createdAt: string;
}

@Component({
  selector: "app-user-management",
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    TopbarComponent,
    PButttonComponent,
    ModaAddProfileComponent,
    TableComponent,
    InputSearchComponent,
    ReactiveFormsModule,
    DropdownModule,
    FormsModule,
    CanAccessDirective,
  ],
  templateUrl: "./user-profile.component.html",
  styleUrl: "./user-profile.component.scss",
})
export class UserManagementComponent implements OnInit {
  profiles: IProfilesResponse[] = [];

  formGroup = this.fb.group({
    search: [""],
    status: [null],
  });
  dados = signal<MappedProfile[]>([]);
  selectedCity: any;

  colunas = signal<ColumnDef[]>([
    {
      field: "status",
      header: "Status",
      type: "status",
      width: "150px",
      interactive: true,
      authority: "WRITE_PROFILE",
      onToggle: (row) => this.onChangeStatus(row.id),
    },
    { field: "name", header: "Nome" },
    { field: "rules", header: "Regras" },
  ]);

  constructor(
    private fb: FormBuilder,
    private pfServices: ProfileService,
    private tsService: ToastService,
    private route: Router,
    private authService: AuthService
  ) {}

  @ViewChild(ModaAddProfileComponent) dialogRef!: ModaAddProfileComponent;

  isSaving = false;

  onRowClick(row: any) {
    if (!this.authService.hasAuthority("WRITE_PROFILE")) {
      return this.tsService.error("Você não tem permissão para editar perfis.");
    }
    this.route.navigate(["profile-detail/", row.id]);
  }

  onChangeStatus(id: number) {
    this.pfServices.changeStatus(id).subscribe({
      next: () => {
        this.tsService.success("Status alterado com sucesso.");

        // Barbosinha Mandou
        this.dados.update((currentData) =>
          currentData.map((item) =>
            item.id === id ? { ...item, status: !item.status } : item
          )
        );
      },
      error: (error) => {
        // Se der erro, não altera nada na lista e mantém o status original
        this.tsService.error("Erro ao alterar status do perfil.");
      },
    });
  }

  ngOnInit(): void {
    this.getProfiles();

    this.formGroup.controls.search.valueChanges
      .pipe(debounceTime(400))
      .subscribe((value) => {
        this.getProfiles();
      });

    this.formGroup.controls.status.valueChanges
      .pipe(debounceTime(400))
      .subscribe((value: any) => {
        this.getProfiles(
          value ? (value.name === "Ativo" ? true : false) : undefined
        );
      });
  }

  onSave() {
    this.dialogRef.showDialog();
  }

  getProfiles(status?: boolean) {
    this.pfServices
      .getProfiles(this.formGroup.controls.search.value!, status)
      .subscribe({
        next: (response) => {
          this.profiles = response.data.content;

          const dadosMapeados = this.profiles.map((profile) => ({
            ...profile,
            name: profile.name.toUpperCase(),
            rules:
              profile.rulesIds.length > 3
                ? profile.rulesIds
                    .slice(0, 3)
                    .map((rule: any) => rule.name)
                    .join(", ") + "..."
                : profile.rulesIds.map((rule: any) => rule.name).join(", "),
            status: profile.status,
          }));

          this.dados.set(dadosMapeados);
        },
        error: (error) => {},
      });
  }
}
