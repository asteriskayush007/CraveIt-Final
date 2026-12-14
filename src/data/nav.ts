export interface NavItem {
  to: string;
  label: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/offers", label: "Offers" },
  { to: "/about", label: "About" },
  { to: "/help", label: "Help" },
  { to: "/contact", label: "Contact" },
];

export const FOOTER_NAV: NavItem[] = [
  ...PRIMARY_NAV,
  { to: "/search", label: "Search" },
  { to: "/orders", label: "Orders" },
  { to: "/favorites", label: "Favourites" },
  { to: "/profile", label: "Profile" },
];
