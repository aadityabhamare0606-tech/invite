import type { Metadata } from "next";
import PhotoBoothGuest from "@/components/PhotoBoothGuest";
import { DEMO_EVENT, toTheme } from "@/lib/photo-booth";

export const metadata: Metadata = {
  title: "Try the Photo Booth",
  description: "Take a sample wedding photo strip. Your photos stay on your phone.",
  robots: { index: false, follow: true },
};

export default async function TryBoothPage({ searchParams }: { searchParams: Promise<{ design?: string }> }) {
  const theme = toTheme((await searchParams).design);
  return <PhotoBoothGuest event={{ ...DEMO_EVENT, theme }} initialPhotos={[]} demo />;
}
