import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { API } from "../../utils/utils";
import { IRoles } from "../models/Roles";
import { PageData } from "../models/Pagination";

@Injectable({
  providedIn: "root",
})
export class RolesService {
  constructor(private http: HttpClient) {}

  getRoles() {
    return this.http.get<PageData<IRoles>>(API + "/security/rules?size=1000");
  }
}
