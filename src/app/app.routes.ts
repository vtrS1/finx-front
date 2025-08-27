import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./pages/auth/login/login.component").then(
        (m) => m.LoginComponent
      ),
  },
  {
    path: "forgot-password",
    loadComponent: () =>
      import(
        "./pages/auth/login/forgot-password/forgot-password.component"
      ).then((m) => m.ForgotPasswordComponent),
  },
  {
    path: "forgot-password-email",
    loadComponent: () =>
      import(
        "./pages/auth/login/forgot-password-email/forgot-password-email.component"
      ).then((m) => m.ForgotPasswordEmailComponent),
  },
  {
    path: "home",
    loadComponent: () =>
      import("./pages/home/home.component").then((m) => m.HomeComponent),
  },
  {
    path: "profiles",
    loadComponent: () =>
      import("./pages/profiles/user-profile.component").then(
        (m) => m.UserManagementComponent
      ),
  },
  {
    path: "profile-detail/:id",
    loadComponent: () =>
      import("./pages/profiles/profile-detail/profile-detail.component").then(
        (m) => m.ProfileDetailComponent
      ),
  },
  {
    path: "users",
    loadComponent: () =>
      import("./pages/users/users.component").then((m) => m.UsersComponent),
  },
  {
    path: "user-detail/:id",
    loadComponent: () =>
      import("./pages/users/user-detail/user-detail.component").then(
        (m) => m.UserDetailComponent
      ),
  },
];
