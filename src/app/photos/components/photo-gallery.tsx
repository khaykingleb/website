"use client";

import Image from "next/image";
import { useState } from "react";
import { TbBorderAll, TbLayoutBoard } from "react-icons/tb";

import { PhotoViewer } from "@/app/photos/components/photo-viewer";
import type { Photo } from "@/app/photos/photos";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

/** Width divided by height of the cells that show whole photos. */
const WHOLE_CELL_RATIO = 4 / 5;
/** Photos that load right away: the first two rows on a desktop. */
const EAGER_PHOTO_COUNT = 8;

/**
 * Grid of photos as wide as the window, with the logo and the buttons above it.
 * A button switches between square and whole photos, and a click on a photo opens
 * it in full screen.
 *
 * @param photos - The photos to show, in order.
 * @returns The PhotoGallery component.
 */
export const PhotoGallery = ({ photos }: { photos: Photo[] }) => {
  const [showsSquares, setShowsSquares] = useState(true);
  const [openPhotoIndex, setOpenPhotoIndex] = useState<number | null>(null);
  const ViewIcon = showsSquares ? TbBorderAll : TbLayoutBoard;
  const viewButtonLabel = showsSquares ? "Show whole photos" : "Show squares";
  const cellRatio = showsSquares ? 1 : WHOLE_CELL_RATIO;

  return (
    <div
      className={`
        flex-1 px-6 pt-6 pb-6
        sm:px-10 sm:pt-8
        lg:px-4
        xl:px-8
      `}
    >
      <header className="flex items-start justify-between">
        <Logo />
        <div
          className={`
            mt-1 flex gap-5
            lg:mt-0
          `}
        >
          <button
            type="button"
            onClick={() => setShowsSquares(!showsSquares)}
            aria-label={viewButtonLabel}
            title={viewButtonLabel}
            className={`
              -m-2 cursor-pointer p-2 text-base-content/60 transition-colors
              hover:text-accent
            `}
          >
            <ViewIcon strokeWidth={1.5} className="h-[22px] w-[22px]" />
          </button>
          <ThemeToggle />
        </div>
      </header>
      <main className="mt-7">
        <h1 className="sr-only">Photos</h1>
        <ul
          className={`
            grid grid-cols-2 gap-[clamp(10px,1.3vw,24px)]
            sm:grid-cols-3
            lg:grid-cols-4
          `}
        >
          {photos.map(({ alt, full, square, width, height }, index) => {
            const imageRatio = showsSquares ? 1 : width / height;
            // Tall photos are narrower than their cell, so that they fit its
            // height.
            const imageWidth = Math.min(1, imageRatio / cellRatio);
            return (
              <li key={full}>
                <button
                  type="button"
                  onClick={() => setOpenPhotoIndex(index)}
                  style={{ aspectRatio: cellRatio }}
                  className={`
                    flex w-full cursor-pointer items-center justify-center
                  `}
                >
                  <Image
                    src={showsSquares ? square : full}
                    alt={alt}
                    width={width}
                    height={height}
                    // A column takes a quarter, a third, or half of the window, and
                    // the photo takes a part of it.
                    sizes={`
                      (min-width: 1024px) ${Math.floor(25 * imageWidth)}vw,
                      (min-width: 640px) ${Math.floor(33 * imageWidth)}vw,
                      ${Math.floor(50 * imageWidth)}vw
                    `}
                    loading={index < EAGER_PHOTO_COUNT ? "eager" : "lazy"}
                    // Keeps the space free, so nothing moves while photos load.
                    style={{
                      width: `${imageWidth * 100}%`,
                      aspectRatio: imageRatio,
                    }}
                    className="h-auto bg-base-200 object-cover"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </main>
      {openPhotoIndex !== null && (
        <PhotoViewer
          photos={photos}
          initialIndex={openPhotoIndex}
          onClose={() => setOpenPhotoIndex(null)}
        />
      )}
    </div>
  );
};
