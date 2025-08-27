import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ISaveUser, IUser } from "../models/Users";
import { Data, PageData } from "../models/Pagination";
import { API } from "../../utils/utils";

@Injectable({
  providedIn: "root",
})
export class UsersService {
  constructor(private http: HttpClient) {}

  getUsers(search?: string, status?: string, page?: number, size?: number) {
    return this.http.get<PageData<IUser>>(
      API +
        `/core/company-user?search=${search}&status=${status}&page=${page}&size=${size}`
    );
  }

  changeStatus(id: number) {
    return this.http.patch(API + "/core/company-user/" + id, {});
  }

  SaveUser(user: ISaveUser) {
    return this.http.post<IUser>(API + "/core/company-user", user);
  }

  changePassword(id: number, password: string) {
    return this.http.put(API + `/security/auth/change-password/${id}`, {
      password: password,
    });
  }

  getById(id: number) {
    return this.http.get<Data<IUser>>(API + "/core/company-user/" + id);
  }

  updateUser(id: number, user: Partial<ISaveUser>) {
    const userWithId = { ...user, id };
    return this.http.post<IUser>(API + "/core/company-user", userWithId);
  }
}
