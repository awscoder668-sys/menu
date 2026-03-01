export type Lang = "ro" | "en";

export type MenuItem = {
  id: string;
  categoryId: string;
  name: Record<Lang, string>;
  description?: Record<Lang, string>;
  weight?: string; // e.g. "350g"
  priceLei: number;
  image?: string; // /images/...
  tags?: string[]; // e.g. ["picant", "new"]
};

export type MenuCategory = {
  id: string;
  name: Record<Lang, string>;
  icon?: string; // emoji or icon name
};

export type VenueMenu = {
  venueSlug: string;
  venueName: string;
  updatedAt: string;
  phone?: string;
  address?: string;
  bookingUrl?: string;
  categories: MenuCategory[];
  items: MenuItem[];
};
