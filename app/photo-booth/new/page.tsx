import type { Metadata } from "next";
import PhotoBoothOwner from "@/components/PhotoBoothOwner";

export const metadata: Metadata = { title: "Photo Booth Desk", robots: { index: false, follow: false } };

export default function NewBoothPage() {
  return <PhotoBoothOwner />;
}
