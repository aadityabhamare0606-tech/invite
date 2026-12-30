import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhotoBoothGuest from "@/components/PhotoBoothGuest";
import { getEvent, listPhotos } from "@/lib/photo-booth-store";

type Props = { params: Promise<{ eventId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEvent((await params).eventId);
  if (!event) return { title: "Photo booth not found", robots: { index: false } };
  const title = `${event.coupleNames}: Photo Booth`;
  const description = "Step in, strike three poses and add your strip to the wedding album.";
  return {
    title,
    description,
    alternates: { canonical: `/photo-booth/${event.id}` },
    robots: { index: false, follow: false },
    openGraph: { title, description, type: "website" },
  };
}

export default async function GuestBoothPage({ params }: Props) {
  const event = await getEvent((await params).eventId);
  if (!event) notFound();
  return <PhotoBoothGuest event={event} initialPhotos={await listPhotos(event.id)} />;
}
