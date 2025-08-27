import { UploadDocDTO } from './RegisterEnterpriseDTO';

export interface Partners {
  id?: any;
  name: string;
  cpf: string;
  email: string;
  phone: string;
  responsibleType: string;
  password?: string;
  passwordConfirm?: string;
  files?: any;
}
