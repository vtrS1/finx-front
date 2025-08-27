export interface IProfiles {
  id?: number;
  name: string;
  rulesIds: number[];
}

export interface IProfilesResponse {
  id: number;
  name: string;
  rulesIds: string[];
  status: boolean;
}

export interface profiles<T> {
  data: T;
  error: string | null;
}
