import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhotoBoothAdmin from "@/components/PhotoBoothAdmin";
import { getEvent } from "@/lib/photo-booth-store";

export const metadata: Metadata = { title: "Your Photo Booth", robots: { index: false, follow: false } };

export default async function HostBoothPage({ params }: { params: Promise<{ eventId: string }> }) {
  const event = await getEvent((await params).eventId);
  if (!event) notFound();
  return <PhotoBoothAdmin event={event} />;
}
