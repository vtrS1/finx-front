import { IProfiles } from "./ProfilesDTO";

export interface IUserAuthority {
  sub: string;
  name: string;
  email: string;
  platformId: number;
  isFirstLogin: boolean;
  userAffiliationIds: any[];
  grantedAuthorities: { authority: string }[];
  profiles: Partial<IProfiles>;
  createdAt: number;
  lastLogin: number;
  username: string;
  enabled: boolean;
  accountNonLocked: boolean;
  credentialsNonExpired: boolean;
  accountNonExpired: boolean;
}
