import type { Metadata } from "next";

import { PhotoGallery } from "@/app/photos/components/photo-gallery";
import { photos } from "@/app/photos/photos";
import { Footer } from "@/components/footer";

const url = "https://khaykingleb.com/photos";
const title = "Photos";
const description = "Photos by Gleb Khaykin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    type: "website",
    url,
    title,
    description,
    images: [photos[0].full],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@khaykingleb",
    site: "@khaykingleb",
  },
};

/**
 * Page with all photos.
 *
 * @returns The Photos page component.
 */
export default function PhotosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PhotoGallery photos={photos} />
      <Footer />
    </div>
  );
}
