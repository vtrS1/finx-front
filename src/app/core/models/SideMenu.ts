export interface SideMenuItem {
  label: string;
  icon?: string;
  svgIcon?: string;
  route?: string;
  children?: SideMenuItem[];
  authority?: string | string[];
}
