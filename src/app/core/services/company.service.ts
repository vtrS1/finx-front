import { HttpClient } from "@angular/common/http";
import { computed, Injectable, signal } from "@angular/core";
import { API } from "../../utils/utils";
import { Data, PageData } from "../models/Pagination";
import { ICompany } from "../models/Company";

@Injectable({
  providedIn: "root",
})
export class CompanyService {
  SERVICE_NAME = API + "/core";
  cnpj: string = "";
  emailRequest: string = "";
  password: string = "";
  typeResponsibiy: string[] = [];
  private _result = signal<any | null>(null);

  constructor(private http: HttpClient) {}

  setResult(data: any) {
    this._result.set(data);
  }

  get result() {
    return this._result();
  }

  readonly hasResult = computed(() => !!this._result());

  findCnpj(cnpj: string) {
    return this.http.get(this.SERVICE_NAME + `/company/by-cnpj?cnpj=${cnpj}`, {
      withCredentials: true,
    });
  }

  findCnpjProcess(cnpj: string) {
    return this.http.get(
      this.SERVICE_NAME + `/company/by-cnpj-process?cnpj=${cnpj}`,
      { withCredentials: true }
    );
  }

  saveCompany(form: any) {
    return this.http.post<any>(this.SERVICE_NAME + "/company", form, {
      withCredentials: true,
    });
  }

  saveDocs(form: any) {
    return this.http.post<any>(this.SERVICE_NAME + "/company/docs", form, {
      withCredentials: true,
    });
  }

  requestEmail(cnpj: string) {
    return this.http.get<any>(
      this.SERVICE_NAME + `/company/validate?cnpj=${cnpj}`,
      { withCredentials: true }
    );
  }

  requestEmail4pin(cnpj: string) {
    return this.http.get<any>(
      this.SERVICE_NAME + `/by-cnpj-pass/pin4?cnpj=${cnpj}`,
      { withCredentials: true }
    );
  }

  getListCompanys() {
    return this.http.get<Data<ICompany[]>>(
      this.SERVICE_NAME + `/company/list`,
      {
        withCredentials: true,
      }
    );
  }

  validatePin(cnpj: string, pin: string) {
    return this.http.get<any>(
      this.SERVICE_NAME + `/company/by-cnpj-pass/pin4?cnpj=${cnpj}&pin4=${pin}`,
      { withCredentials: true }
    );
  }

  reprovedFields(cnpj: string) {
    return this.http.get<any>(this.SERVICE_NAME + "/company/reproved-fields", {
      params: { cnpj },
      withCredentials: true,
    });
  }

  byCnpj(pin6: string, cnpj: string) {
    return this.http.get<any>(
      this.SERVICE_NAME +
        `/company/by-cnpj-pass/pin6?pin6=${pin6}&cnpj=${cnpj}`,
      { withCredentials: true }
    );
  }

  getByCnpj(cnpj: string) {
    return this.http.get<any>(
      this.SERVICE_NAME + `/company/by-cnpj-process?cnpj=${cnpj}`,
      { withCredentials: true }
    );
  }

  resendPin(cnpj: string) {
    return this.http.patch<any>(
      this.SERVICE_NAME + `/company/resend?cnpj=${cnpj}`,
      {},
      { withCredentials: true }
    );
  }
}
