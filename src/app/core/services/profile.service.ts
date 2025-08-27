import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { IProfiles, IProfilesResponse, profiles } from "../models/ProfilesDTO";
import { API } from "../../utils/utils";
import { PageData } from "../models/Pagination";

@Injectable({
  providedIn: "root",
})
export class ProfileService {
  constructor(private http: HttpClient) {}

  saveProfile(profile: IProfiles) {
    return this.http.post(API + "/core/company/profile", profile);
  }

  getProfiles(search?: string, status?: boolean) {
    return this.http.get<PageData<IProfilesResponse>>(
      API + `/security/profiles?search=${search}&status=${status}`
    );
  }

  changeStatus(id: number) {
    return this.http.patch(
      API + "/security/profiles/" + id + "/profile-status",
      {}
    );
  }

  getProfileById(id: number) {
    return this.http.get<profiles<IProfilesResponse>>(
      API + "/security/profiles/" + id,
      {}
    );
  }
}
