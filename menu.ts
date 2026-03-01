import menus from "@/data/menus.json";
import type { VenueMenu } from "@/lib/types";

export function getVenueMenu(venueSlug: string): VenueMenu | null {
  // @ts-expect-error - typed at runtime
  const m = menus?.[venueSlug];
  return m ?? null;
}
