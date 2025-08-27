import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API } from '../../utils/utils';

@Injectable({
  providedIn: 'root',
})
export class CepService {
  SERVICE_NAME = API + '/core';
  constructor(private http: HttpClient) {}

  getCep(cep: string) {
    return this.http.get<any>(this.SERVICE_NAME + `/company/location-by-cep?cep=${cep}`);
  }
}
