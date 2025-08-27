import { Component, OnInit } from "@angular/core";
import { SidebarComponent } from "../../../shared/components/sidebar/sidebar.component";
import { TopbarComponent } from "../../../shared/components/topbar/topbar.component";
import { ActivatedRoute, Router } from "@angular/router";
import { ProfileService } from "../../../core/services/profile.service";
import { PButttonComponent } from "../../../shared/components/p-buttton/p-buttton.component";
import { InputSwitchModule } from "primeng/inputswitch";
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import { IProfilesResponse } from "../../../core/models/ProfilesDTO";
import { InputTextComponent } from "../../../shared/components/input-text/input-text.component";
import { MultiSelectModule } from "primeng/multiselect";
import { RolesService } from "../../../core/services/roles.service";
import { IRoles } from "../../../core/models/Roles";
import {
  TableComponent,
  ColumnDef,
} from "../../../shared/components/table/table.component";
import { ToastService } from "../../../core/services/toast.service";

@Component({
  selector: "app-profile-detail",
  standalone: true,
  imports: [
    SidebarComponent,
    TopbarComponent,
    PButttonComponent,
    InputSwitchModule,
    InputTextComponent,
    ReactiveFormsModule,
    MultiSelectModule,
    TableComponent,
  ],
  templateUrl: "./profile-detail.component.html",
  styleUrl: "./profile-detail.component.scss",
})
export class ProfileDetailComponent implements OnInit {
  Profile: IProfilesResponse | null = null;
  ProfileId: number | null = null;
  Roles: IRoles[] = [];
  RolesSize: number = 0;
  RolesSelected: number = 0;
  addedPermissions: any[] = [];
  isSaving: boolean = false; // Flag para evitar cliques duplos
  isAddingPermissions: boolean = false; // Flag para evitar cliques duplos no adicionar

  constructor(
    private activatedRout: ActivatedRoute,
    private psService: ProfileService,
    private formBuilder: FormBuilder,
    private rlService: RolesService,
    private tsService: ToastService,
    private router: Router
  ) {}

  formGroup = this.formBuilder.group({
    name: [""],
    description: [""],
    status: [false],
    selectedPermissions: [[] as any[]],
  });

  selectedPermissionsColumns: ColumnDef[] = [
    {
      field: "name",
      header: "Permissão",
      type: "text",
      width: "auto",
      align: "left",
    },
    {
      field: "actions",
      header: "",
      type: "actions",
      width: "60px",
      align: "center",
      actions: [
        {
          icon: "pi pi-trash",
          severity: "danger",
          tooltip: "Remover permissão",
          onClick: (row) => this.removePermission(row),
        },
      ],
    },
  ];

  get availableRoles() {
    return this.Roles.filter(
      (role) =>
        !this.addedPermissions.some((addedPerm) => addedPerm.id === role.id)
    );
  }

  get selectedPermissionsData() {
    return this.addedPermissions;
  }

  ngOnInit(): void {
    this.getRoles();

    this.activatedRout.params.subscribe((params) => {
      if (params["id"]) {
        this.getProfileDetails(params["id"]);
      }
    });
  }

  getProfileDetails(id: number) {
    this.ProfileId = id;
    this.psService.getProfileById(id).subscribe((profile) => {
      this.Profile = profile.data;
      this.formGroup.patchValue({
        name: profile.data.name,
        status: profile.data.status,
      });

      const rulesToUse = profile.data.rulesIds || [];
      this.preselectUserRoles(rulesToUse);
    });
  }

  preselectUserRoles(rulesIds: any[]) {
    if (!rulesIds || rulesIds.length === 0) {
      return;
    }

    const numericIds = rulesIds.map((rule) => {
      if (typeof rule === "object" && rule.id) {
        return rule.id;
      }
      return typeof rule === "string" ? parseInt(rule) : rule;
    });

    const userRoles = this.Roles.filter((role) => {
      return numericIds.includes(role.id!);
    });

    this.addedPermissions = [...userRoles];
  }

  getRoles() {
    this.rlService.getRoles().subscribe((roles) => {
      this.Roles = roles.data.content;
      this.RolesSize = roles.data.content.length;
    });
  }

  addPermissions() {
    if (this.isAddingPermissions) {
      return;
    }

    this.isAddingPermissions = true;

    const selectedFromMultiSelect =
      this.formGroup.get("selectedPermissions")?.value || [];

    if (
      !Array.isArray(selectedFromMultiSelect) ||
      selectedFromMultiSelect.length === 0
    ) {
      this.tsService.error("Selecione pelo menos uma permissão.");
      setTimeout(() => {
        this.isAddingPermissions = false;
      }, 500);
      return;
    }

    this.addedPermissions = [
      ...this.addedPermissions,
      ...selectedFromMultiSelect,
    ];

    this.formGroup.patchValue({ selectedPermissions: null });

    setTimeout(() => {
      this.isAddingPermissions = false;
    }, 500);
  }

  removePermission(permission: any) {
    this.addedPermissions = this.addedPermissions.filter(
      (p) => p.id !== permission.id
    );
  }

  saveProfile() {
    if (this.isSaving) {
      return;
    }

    if (!this.ProfileId) {
      this.tsService.error("ID do perfil não encontrado.");
      return;
    }

    this.isSaving = true;

    const payload = {
      id: this.ProfileId,
      name: this.formGroup.get("name")?.value || "",
      status: this.formGroup.get("status")?.value,
      rulesIds: this.addedPermissions.map((role) => role.id),
    };

    this.psService.saveProfile(payload).subscribe({
      next: (response) => {
        this.tsService.success("Perfil atualizado com sucesso!");
        this.router.navigate(["/profiles"]);
        this.isSaving = false;
      },
      error: (error) => {
        this.tsService.error("Erro ao salvar o perfil.");
        this.isSaving = false;
      },
    });
  }

  onStatusChange() {}

  goBack(): void {
    this.router.navigate(["/profiles"]);
  }
}
