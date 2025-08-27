import { Component, OnInit } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { ToastsComponent } from "./shared/components/toasts/toasts.component";
import { AuthService } from "./core/services/auth.service";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [ToastsComponent, RouterOutlet],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent implements OnInit {
  title = "backoffice-empresarial";

  constructor(private authService: AuthService) {}

  ngOnInit() {
    const hasToken = this.authService.getAccessToken();
    const hasUserInfo = this.authService.getRawUserInfo();

    if (hasToken && !hasUserInfo) {
      this.authService.fetchUserInfo().subscribe({
        next: (userInfo) => {
          this.authService.setUserInfo(userInfo.data);
        },
        error: (error) => {
          console.error("Error fetching user info on app init:", error);
          this.authService.clearTokens();
          this.authService.clearUserInfo();
        },
      });
    }
  }
}
