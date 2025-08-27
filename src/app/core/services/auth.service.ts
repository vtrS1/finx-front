import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { API } from "../../utils/utils";
import { BehaviorSubject, Observable } from "rxjs";
import { IUserAuthority } from "../models/UserAuthority";
import { Data } from "../models/Pagination";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private userInfo$ = new BehaviorSubject<IUserAuthority | null>(null);
  URL = API + "/security";
  private useLocalStorage = false;
  email: string = "";

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }

  setStoragePersistence(keepConnected: boolean) {
    this.useLocalStorage = keepConnected;
  }

  private get storage(): Storage {
    return this.useLocalStorage ? localStorage : sessionStorage;
  }

  setTokens(accessToken: string, refreshToken: string) {
    this.storage.setItem("accessToken", accessToken);
    this.storage.setItem("refreshToken", refreshToken);
  }

  getAccessToken(): string | null {
    return (
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("accessToken")
    );
  }

  getRefreshToken(): string | null {
    return (
      sessionStorage.getItem("refreshToken") ||
      localStorage.getItem("refreshToken")
    );
  }

  clearTokens() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    this.clearUserFromStorage();
  }

  private saveUserToStorage(user: IUserAuthority): void {
    this.storage.setItem("userInfo", JSON.stringify(user));
  }

  private loadUserFromStorage(): void {
    const userData =
      sessionStorage.getItem("userInfo") || localStorage.getItem("userInfo");
    if (userData) {
      try {
        const user = JSON.parse(userData) as IUserAuthority;
        this.userInfo$.next(user);
      } catch (error) {
        console.error("Error parsing user data from storage:", error);
        this.clearUserFromStorage();
      }
    }
  }

  private clearUserFromStorage(): void {
    localStorage.removeItem("userInfo");
    sessionStorage.removeItem("userInfo");
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post(
      this.URL + "/auth/login",
      {
        email,
        password,
        platformId: 1,
      },
      { withCredentials: true }
    );
  }

  refreshToken(): Observable<any> {
    const refreshToken = this.getRefreshToken();

    if (!refreshToken) {
      throw new Error("No refresh token available");
    }

    return this.http.post(`${this.URL}/auth/refresh`, { refreshToken });
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.patch(
      `${this.URL}/auth/reset-password?email=${email}&platformId=1`,
      {}
    );
  }

  changePassword(password: string): Observable<any> {
    return this.http.patch(
      `${this.URL}/auth/change-password`,
      {
        password,
        platformId: 1,
      },
      { withCredentials: true }
    );
  }

  fetchUserInfo() {
    return this.http.get<Data<IUserAuthority>>(`${this.URL}/users/me`, {
      withCredentials: true,
    });
  }

  setUserInfo(user: IUserAuthority): void {
    this.userInfo$.next(user);
    this.saveUserToStorage(user);
  }

  clearUserInfo(): void {
    this.userInfo$.next(null);
    this.clearUserFromStorage();
  }

  getUserInfo(): Observable<IUserAuthority | null> {
    return this.userInfo$.asObservable();
  }

  getRawUserInfo(): IUserAuthority | null {
    return this.userInfo$.getValue();
  }

  hasAuthority(authority: string): boolean {
    return (
      this.getRawUserInfo()?.grantedAuthorities.some(
        (a) => a.authority === authority
      ) ?? false
    );
  }

  hasAnyAuthority(...roles: string[]): boolean {
    if (roles.includes("PUBLIC")) {
      return true;
    }

    const user = this.getRawUserInfo();
    if (!user || !user.grantedAuthorities) {
      return false;
    }

    return roles.some((role) =>
      user.grantedAuthorities.some((a) => a.authority === role)
    );
  }

  isFirstLogin(): boolean {
    return this.getRawUserInfo()?.isFirstLogin ?? false;
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken() && !!this.getRawUserInfo();
  }
}
