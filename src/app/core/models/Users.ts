export interface IUser {
  id?: number;
  platformId: number;
  email: string;
  name: string;
  isFirstLogin: boolean;
  status: "ACTIVE" | "INACTIVE";
  lastLogin: string;
  lastChangePassword: number | null;
  createdAt: string;
  updatedAt: string;
  profiles?: any[];
  companies?: any[];
}

export interface ISaveUser {
  name: string;
  email: string;
  password?: string;
  companyIds?: number[];
  status: "ACTIVE" | "INACTIVE";
  profileIds: number[];
  generatedPassword?: boolean | null;
}
