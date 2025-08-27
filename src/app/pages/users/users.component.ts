import { Component, OnInit, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SideMenuService } from "../../core/services/sidemenu.service";
import { SidebarComponent } from "../../shared/components/sidebar/sidebar.component";
import { TopbarComponent } from "../../shared/components/topbar/topbar.component";
import { PButttonComponent } from "../../shared/components/p-buttton/p-buttton.component";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import {
  ColumnDef,
  TableComponent,
} from "../../shared/components/table/table.component";
import { UsersService } from "../../core/services/users.service";
import { InputSearchComponent } from "../../shared/components/input-search/input-search.component";
import { DropdownModule } from "primeng/dropdown";
import { PaginatorModule } from "primeng/paginator";
import { ToastService } from "../../core/services/toast.service";
import { debounceTime } from "rxjs";
import { Router } from "@angular/router";
import { IUser } from "../../core/models/Users";
import { TablePagination } from "../../core/models/Pagination";
import { ModalAddUsersComponent } from "./modal-add-users/modal-add-users.component";
import { ModalPasswordComponent } from "../../shared/components/modal-password/modal-password.component";
import { AuthService } from "../../core/services/auth.service";
import { CanAccessDirective } from "../../shared/directives/can-access.directive";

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
  selector: "app-users",
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    TopbarComponent,
    PButttonComponent,
    TableComponent,
    InputSearchComponent,
    ReactiveFormsModule,
    DropdownModule,
    PaginatorModule,
    FormsModule,
    ModalAddUsersComponent,
    ModalPasswordComponent,
    CanAccessDirective,
  ],
  templateUrl: "./users.component.html",
  styleUrl: "./users.component.scss",
})
export class UsersComponent implements OnInit {
  users: IUser[] = [];
  dados = signal<MappedUser[]>([]);

  Math = Math;

  pagination: TablePagination = {
    page: 0,
    size: 10,
    total: 0,
    totalPages: 0,
    first: true,
    last: false,
  };

  first = 0;
  rows = 10;

  showAddUserModal = false;

  showPasswordModal = false;
  selectedUserId: number | null = null;

  get debugInfo() {
    return {
      showPasswordModal: this.showPasswordModal,
      selectedUserId: this.selectedUserId,
      timestamp: new Date().toISOString(),
    };
  }

  formGroup = this.fb.group({
    search: [""],
    status: [null],
  });

  colunas = signal<ColumnDef[]>([
    {
      field: "status",
      header: "Status",
      type: "status",
      width: "120px",
      interactive: true,
      authority: "WRITE_USER",
      onToggle: (row, checked) => this.onChangeStatus(row.id, checked),
    },
    { field: "name", header: "Nome", width: "200px" },
    { field: "email", header: "Email", width: "250px" },
    {
      field: "actions",
      header: "",
      type: "actions",
      width: "100px",
      align: "center",
      actions: [
        {
          id: "change-password",
          icon: "pi pi-key",
          tooltip: "Alterar senha",
          severity: "primary",
          authority: "WRITE_USER",
          onClick: (row) => this.onChangePassword(row),
        },
      ],
    },
  ]);

  constructor(
    private fb: FormBuilder,
    private usersService: UsersService,
    private tsService: ToastService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.getUsers();
    this.setupFormSubscriptions();
  }

  setupFormSubscriptions(): void {
    this.formGroup.controls.search.valueChanges
      .pipe(debounceTime(400))
      .subscribe(() => {
        this.pagination.page = 0;
        this.getUsers();
      });

    this.formGroup.controls.status.valueChanges
      .pipe(debounceTime(400))
      .subscribe((value: any) => {
        this.pagination.page = 0;
        this.getUsers();
      });
  }

  getUsers(): void {
    const search = this.formGroup.controls.search.value || "";
    const statusValue = this.formGroup.controls.status.value;
    const status = statusValue
      ? (statusValue as any).name === "Ativo"
        ? "ACTIVE"
        : "INACTIVE"
      : undefined;

    this.usersService
      .getUsers(search, status, this.pagination.page, this.pagination.size)
      .subscribe({
        next: (response) => {
          this.users = response.data.content;

          this.pagination = {
            page: response.data.number,
            size: response.data.size,
            total: response.data.totalElements,
            totalPages: response.data.totalPages,
            first: response.data.first,
            last: response.data.last,
          };

          this.first = response.data.number * response.data.size;
          this.rows = response.data.size;

          const dadosMapeados = this.users.map((user) => ({
            ...user,
            id: user.id!,
            name: user.name.toUpperCase(),
            email: user.email,
            status: user.status === "ACTIVE" ? true : false,
            lastLogin: user.lastLogin,
            createdAt: user.createdAt,
          }));

          this.dados.set(dadosMapeados);
        },
        error: (error) => {
          this.tsService.error("Erro ao carregar usuários");
        },
      });
  }

  onChangeStatus(id: number, checked?: boolean): void {
    this.usersService.changeStatus(id).subscribe({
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
        this.tsService.error(error.error.error.message);
      },
    });
  }

  onChangePassword(row: MappedUser): void {
    this.selectedUserId = row.id;
    this.showPasswordModal = true;
  }

  onPasswordModalVisibleChange(visible: boolean): void {
    this.showPasswordModal = visible;
    if (!visible) {
      this.selectedUserId = null;
    }
  }

  onPasswordChanged(): void {
    this.showPasswordModal = false;
    this.selectedUserId = null;
    this.tsService.success("Senha alterada com sucesso!");
  }

  onPasswordCreated(passwordData: any): void {
    if (this.selectedUserId && passwordData.password) {
      this.usersService
        .changePassword(this.selectedUserId, passwordData.password)
        .subscribe({
          next: (response) => {
            this.onPasswordChanged();
          },
          error: (error) => {
            this.tsService.error(
              "Erro ao alterar senha: " +
                (error?.error?.message || error?.message || "Erro desconhecido")
            );
            this.showPasswordModal = false;
            this.selectedUserId = null;
          },
        });
    } else {
      this.tsService.error("Erro: dados incompletos para alteração de senha");
      this.showPasswordModal = false;
      this.selectedUserId = null;
    }
  }

  onRowClick(row: MappedUser): void {
    if (!this.authService.hasAuthority("WRITE_USER")) {
      return this.tsService.error(
        "Você não tem permissão para editar usuários."
      );
    }

    this.router.navigate(["/user-detail/", row.id]);
  }

  onPaginatorPageChange(event: any): void {
    this.pagination.page = event.page;
    this.pagination.size = event.rows;
    this.first = event.first;
    this.rows = event.rows;
    this.getUsers();
  }

  onAddUser(): void {
    this.tsService.info("Modal de adicionar usuário será implementado");
  }

  handleAddUser(event?: MouseEvent): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.showAddUserModal = true;
  }

  onUserCreated(): void {
    this.showAddUserModal = false;
    this.getUsers();
  }
}
