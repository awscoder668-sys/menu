import { notFound } from "next/navigation";
import { getVenueMenu } from "@/lib/menu";
import MenuClient from "@/components/MenuClient";
import type { Metadata } from "next";

export function generateMetadata({ params }: { params: { venue: string } }): Metadata {
  const menu = getVenueMenu(params.venue);
  if (!menu) return { title: "Meniu digital" };

  return {
    title: `${menu.venueName} • Meniu Digital`,
    description: `Meniu digital pentru ${menu.venueName}.`,
    openGraph: {
      title: `${menu.venueName} • Meniu Digital`,
      description: `Meniu digital pentru ${menu.venueName}.`,
      type: "website",
    },
  };
}

export default function VenueMenuPage({ params }: { params: { venue: string } }) {
  const menu = getVenueMenu(params.venue);
  if (!menu) return notFound();
  return <MenuClient menu={menu} />;
}
