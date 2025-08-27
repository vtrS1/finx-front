import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { UserSession } from "../models/UserSession";
import { API } from "../../utils/utils";

@Injectable({
  providedIn: "root",
})
export class UserService {
  private userInfo$ = new BehaviorSubject<UserSession | null>(null);
  private URL = API + "/security";

  constructor(private http: HttpClient) {}

  fetchUserInfo() {
    return this.http.get<UserSession>(`${this.URL}/session/me`, {
      withCredentials: true,
    });
  }

  setUserInfo(user: UserSession): void {
    this.userInfo$.next(user);
  }

  clearUserInfo(): void {
    this.userInfo$.next(null);
  }

  getUserInfo(): Observable<UserSession | null> {
    return this.userInfo$.asObservable();
  }

  getRawUserInfo(): UserSession | null {
    return this.userInfo$.getValue();
  }

  hasAuthority(authority: string): boolean {
    return (
      this.getRawUserInfo()?.authorities.some(
        (a) => a.authority === authority
      ) ?? false
    );
  }

  hasAnyAuthority(...roles: string[]): boolean {
    const user = this.getRawUserInfo();
    return roles.some((role) =>
      user?.authorities.some((a) => a.authority === role)
    );
  }

  hasRuleId(ruleId: number): boolean {
    return (
      this.getRawUserInfo()?.profiles.some((profile) =>
        profile.rulesIds.includes(ruleId)
      ) ?? false
    );
  }

  hasAnyRuleId(...ruleIds: number[]): boolean {
    const user = this.getRawUserInfo();
    return ruleIds.some((id) =>
      user?.profiles.some((profile) => profile.rulesIds.includes(id))
    );
  }

  isFirstLogin(): boolean {
    return this.getRawUserInfo()?.isFirstLogin ?? false;
  }
}
