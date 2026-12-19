export interface NavItem {
  label: string;
  to: string;
  index: string;
}

export const navItems: NavItem[] = [
  { label: "Home", to: "/", index: "00" },
  { label: "Work", to: "/work", index: "01" },
  { label: "Stack", to: "/stack", index: "02" },
  { label: "Contact", to: "/contact", index: "03" },
];
