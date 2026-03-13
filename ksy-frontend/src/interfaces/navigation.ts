export interface NavigationLink {
  name: string;
  path?: string;
  subLinks?: NavigationLink[];
}
