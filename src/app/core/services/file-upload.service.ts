import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API } from '../../utils/utils';

@Injectable({
  providedIn: 'root',
})
export class FileUploadService {
  SERVICE_NAME = API + '/core';
  constructor(private http: HttpClient) {}

  uploadFile(file: any) {
    return this.http.post(this.SERVICE_NAME + '/file', file);
  }
}
