import { Component, OnInit, HostListener } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { Router } from "@angular/router";
import { CommonModule } from "@angular/common";
import {
  ModalPasswordComponent,
  PasswordData,
} from "../modal-password/modal-password.component";
import { AuthService } from "../../../core/services/auth.service";
import { ToastService } from "../../../core/services/toast.service";

@Component({
  selector: "app-topbar",
  standalone: true,
  imports: [MatIconModule, CommonModule, ModalPasswordComponent],
  templateUrl: "./topbar.component.html",
  styleUrl: "./topbar.component.scss",
})
export class TopbarComponent implements OnInit {
  userName: string = "Fulano de Tal";
  isDropdownOpen: boolean = false;
  isPasswordModalVisible: boolean = false;

  constructor(
    private route: Router,
    private authService: AuthService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.authService.getUserInfo().subscribe((user) => {
      if (user) {
        this.userName = user.name;
      }
    });
  }

  @HostListener("document:click", ["$event"])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    const dropdown = target.closest(".relative");
    if (!dropdown) {
      this.isDropdownOpen = false;
    }
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  closeDropdown() {
    this.isDropdownOpen = false;
  }

  changePassword() {
    this.isDropdownOpen = false;
    this.isPasswordModalVisible = true;
  }

  onPasswordCreated(passwordData: PasswordData) {
    this.authService.changePassword(passwordData.password).subscribe({
      next: (response: any) => {
        this.toastService.success("Senha alterada com sucesso!");
        this.isPasswordModalVisible = false;
      },
      error: (error: any) => {
        console.error("Erro ao alterar senha:", error);
        this.toastService.error("Erro ao alterar senha. Tente novamente.");
      },
    });
  }

  onPasswordModalClose() {
    this.isPasswordModalVisible = false;
  }

  goToHome() {
    sessionStorage.clear();
    localStorage.clear();
    this.route.navigate([""]);
  }

  openWhatsApp() {
    window.open("https://wa.me/5592982137000", "_blank");
  }
}
