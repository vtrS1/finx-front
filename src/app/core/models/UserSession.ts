export interface UserSession {
  sub: number;
  name: string;
  email: string;
  username: string;
  password: string;
  pin: string;
  platformId: number;
  isFirstLogin: boolean;
  userAffiliationIds: { key: string; value: number }[];
  authorities: { authority: string }[];
  profiles: {
    id: number;
    platformId: number;
    name: string;
    rulesIds: number[];
  }[];
  createdAt: string;
  lastLogin: string;
  accountNonExpired: boolean;
  accountNonLocked: boolean;
  credentialsNonExpired: boolean;
  enabled: boolean;
}
