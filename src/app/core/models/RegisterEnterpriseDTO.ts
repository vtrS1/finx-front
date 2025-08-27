export interface CompanyDTO {
  id: number;
  companyName: string;
  commercialName: string;
  cnpj: string;
  phone: string;
  email: string;
  files: FileResponseDTO[];
  address: AddressDTO;
  status: string;
  inProcess: string;
  companyResponsibles: CompanyResponsibleDTO[];
}

export interface AddressDTO {
  cep: string;
  state: string;
  city: string;
  district: string;
  street: string;
  number: string;
  complement: string;
}

export interface FileResponseDTO {
  id?: number;
  fileName?: string;
  url?: string;
  uploadDate?: string;
}

export interface UploadDocDTO {
  id?: number;
  fileName?: string;
  url?: string;
}

export interface CompanyResponsibleDTO {
  name: string;
  cpf: string;
  email: string;
  phone: string;
  responsibleType: string;
  files: FileResponseDTO[];

  // Campos ignorados no backend, opcionais no frontend
  password?: string;
  passwordConfirm?: string;
  docFile?: UploadDocDTO;
}
