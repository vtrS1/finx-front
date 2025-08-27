import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SidebarComponent } from "../../../shared/components/sidebar/sidebar.component";
import { TopbarComponent } from "../../../shared/components/topbar/topbar.component";
import { ActivatedRoute, Route, Router } from "@angular/router";
import { UsersService } from "../../../core/services/users.service";
import { PButttonComponent } from "../../../shared/components/p-buttton/p-buttton.component";
import { InputSwitchModule } from "primeng/inputswitch";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { IUser } from "../../../core/models/Users";
import { InputTextComponent } from "../../../shared/components/input-text/input-text.component";
import { MultiSelectModule } from "primeng/multiselect";
import { ProfileService } from "../../../core/services/profile.service";
import { IProfilesResponse } from "../../../core/models/ProfilesDTO";
import {
  TableComponent,
  ColumnDef,
} from "../../../shared/components/table/table.component";
import { ToastService } from "../../../core/services/toast.service";
import { CompanyService } from "../../../core/services/company.service";

@Component({
  selector: "app-user-detail",
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    TopbarComponent,
    PButttonComponent,
    InputSwitchModule,
    InputTextComponent,
    ReactiveFormsModule,
    MultiSelectModule,
    TableComponent,
  ],
  templateUrl: "./user-detail.component.html",
  styleUrl: "./user-detail.component.scss",
})
export class UserDetailComponent implements OnInit {
  User: IUser | null = null;
  UserId: number | null = null;
  Profiles: any[] = [];
  Companies: any[] = [];
  ProfilesSize: number = 0;
  CompaniesSize: number = 0;
  addedProfiles: any[] = [];
  addedCompanies: any[] = [];
  isSaving: boolean = false;
  isAddingProfiles: boolean = false;
  isAddingCompanies: boolean = false;
  isShowingProfileToast: boolean = false;
  isShowingCompanyToast: boolean = false;

  constructor(
    private activatedRoute: ActivatedRoute,
    private usersService: UsersService,
    private profileService: ProfileService,
    private companyService: CompanyService,
    private formBuilder: FormBuilder,
    private tsService: ToastService,
    private route: Router
  ) {}

  formGroup = this.formBuilder.group({
    name: [""],
    email: ["", Validators.email],
    status: [false],
    selectedProfiles: [[] as any[]],
    selectedCompanies: [[] as any[]],
  });

  selectedProfilesColumns: ColumnDef[] = [
    {
      field: "name",
      header: "Perfil",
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
          tooltip: "Remover perfil",
          onClick: (row) => this.removeProfile(row),
        },
      ],
    },
  ];

  selectedCompaniesColumns: ColumnDef[] = [
    {
      field: "commercialName",
      header: "Empresa",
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
          tooltip: "Remover empresa",
          onClick: (row) => this.removeCompany(row),
        },
      ],
    },
  ];

  get availableProfiles() {
    return this.Profiles.filter(
      (profile) => !this.addedProfiles.some((added) => added.id === profile.id)
    );
  }

  get availableCompanies() {
    return this.Companies.filter(
      (company) => !this.addedCompanies.some((added) => added.id === company.id)
    );
  }

  get selectedProfilesData() {
    return this.addedProfiles;
  }

  get selectedCompaniesData() {
    return this.addedCompanies;
  }

  ngOnInit(): void {
    this.getProfiles();
    this.getCompanies();

    this.activatedRoute.params.subscribe((params) => {
      if (params["id"]) {
        this.getUserDetails(params["id"]);
      }
    });
  }

  getUserDetails(id: number) {
    this.UserId = id;
    this.usersService.getById(id).subscribe((response) => {
      this.User = response.data;
      this.formGroup.patchValue({
        name: response.data.name,
        email: response.data.email,
        status: response.data.status === "ACTIVE",
      });

      const userData = response.data as any;

      if (userData.profileIds && userData.profileIds.length > 0) {
        this.preselectUserProfiles(userData.profileIds);
      }
      if (userData.companies && userData.companies.length > 0) {
        this.preselectUserCompanies(userData.companies);
      }
    });
  }

  preselectUserProfiles(profileIds: any[]) {
    if (!profileIds || profileIds.length === 0) {
      return;
    }

    this.addedProfiles = [...profileIds];
  }

  preselectUserCompanies(companyIds: any[]) {
    if (!companyIds || companyIds.length === 0) {
      return;
    }

    // Os dados já vêm como objetos, usar diretamente
    this.addedCompanies = [...companyIds];
  }

  getProfiles() {
    this.profileService.getProfiles().subscribe((profiles) => {
      this.Profiles = profiles.data.content;
      this.ProfilesSize = profiles.data.content.length;
    });
  }

  getCompanies() {
    this.companyService.getListCompanys().subscribe((companies) => {
      this.Companies = companies.data;
      this.CompaniesSize = companies.data.length;
    });
  }

  addProfiles() {
    if (this.isAddingProfiles) {
      return;
    }

    this.isAddingProfiles = true;

    const selectedFromMultiSelect =
      this.formGroup.get("selectedProfiles")?.value || [];

    if (selectedFromMultiSelect.length === 0) {
      if (!this.isShowingProfileToast) {
        this.isShowingProfileToast = true;
        this.tsService.warning(
          "Selecione pelo menos um perfil para adicionar."
        );
        setTimeout(() => {
          this.isShowingProfileToast = false;
        }, 3000);
      }
      this.isAddingProfiles = false;
      return;
    }

    const newProfiles = selectedFromMultiSelect.filter(
      (newProfile: any) =>
        !this.addedProfiles.some(
          (addedProfile) => addedProfile.id === newProfile.id
        )
    );

    this.addedProfiles = [...this.addedProfiles, ...newProfiles];
    this.formGroup.patchValue({ selectedProfiles: null });

    setTimeout(() => {
      this.isAddingProfiles = false;
    }, 500);
  }

  addCompanies() {
    if (this.isAddingCompanies) {
      return;
    }

    this.isAddingCompanies = true;

    const selectedFromMultiSelect =
      this.formGroup.get("selectedCompanies")?.value || [];

    if (selectedFromMultiSelect.length === 0) {
      if (!this.isShowingCompanyToast) {
        this.isShowingCompanyToast = true;
        this.tsService.warning(
          "Selecione pelo menos uma empresa para adicionar."
        );
        setTimeout(() => {
          this.isShowingCompanyToast = false;
        }, 3000);
      }
      this.isAddingCompanies = false;
      return;
    }

    const newCompanies = selectedFromMultiSelect.filter(
      (newCompany: any) =>
        !this.addedCompanies.some(
          (addedCompany) => addedCompany.id === newCompany.id
        )
    );

    this.addedCompanies = [...this.addedCompanies, ...newCompanies];
    this.formGroup.patchValue({ selectedCompanies: null });

    setTimeout(() => {
      this.isAddingCompanies = false;
    }, 500);
  }

  removeProfile(profile: any) {
    this.addedProfiles = this.addedProfiles.filter((p) => p.id !== profile.id);
  }

  removeCompany(company: any) {
    this.addedCompanies = this.addedCompanies.filter(
      (c) => c.id !== company.id
    );
  }

  onChangeStatus() {
    // Apenas para atualizar a UI visualmente
    // O status real será salvo apenas quando clicar em "Salvar"
    // Não faz nenhuma chamada para a API aqui
  }

  saveUser() {
    if (this.isSaving) {
      return;
    }

    if (!this.UserId) {
      this.tsService.error("ID do usuário não encontrado.");
      return;
    }

    this.isSaving = true;

    const payload = {
      name: this.formGroup.get("name")?.value || "",
      email: this.formGroup.get("email")?.value || "",
      status: (this.formGroup.get("status")?.value ? "ACTIVE" : "INACTIVE") as
        | "ACTIVE"
        | "INACTIVE",
      profileIds: this.addedProfiles.map((profile) => profile.id),
      companyIds: this.addedCompanies.map((company) => company.id),
    };

    this.usersService.updateUser(this.UserId, payload).subscribe({
      next: (response) => {
        this.tsService.success("Usuário atualizado com sucesso!");
        this.getUserDetails(this.UserId!);
        this.route.navigate(["/users"]);
        this.isSaving = false;
      },
      error: (error) => {
        this.tsService.error("Erro ao salvar o usuário.");
        this.isSaving = false;
      },
    });
  }

  goBack(): void {
    this.route.navigate(["/users"]);
  }
}
