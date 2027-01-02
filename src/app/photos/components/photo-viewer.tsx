"use client";

import Image from "next/image";
import {
  KeyboardEvent,
  MouseEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { PiCaretLeft, PiCaretRight, PiX } from "react-icons/pi";

import type { Photo } from "@/app/photos/photos";

const controlButton = `
  absolute cursor-pointer p-2 text-base-content/60 transition-colors
  hover:text-accent
`;

/**
 * Find the photo that a row shows.
 *
 * @param row - The row of photos, each as wide as the row.
 * @returns The position of the photo.
 */
const getVisibleIndex = (row: HTMLElement) =>
  Math.round(row.scrollLeft / row.clientWidth);

/**
 * Full-screen view of the photos, which opens when it is rendered.
 *
 * The photos are in a row that scrolls sideways one screen at a time, so the
 * browser handles swipes. The arrow keys and the arrow buttons go around from the
 * last photo to the first.
 *
 * @param photos - All photos, in order.
 * @param initialIndex - The position of the photo to show first.
 * @param onClose - Called after the visitor closes the view. It must stop
 *   rendering this component.
 * @returns The PhotoViewer component.
 */
export const PhotoViewer = ({
  photos,
  initialIndex,
  onClose,
}: {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const [visibleIndex, setVisibleIndex] = useState(initialIndex);

  // Jumps to the clicked photo before anything is visible. Otherwise photo 1 would
  // appear for a moment.
  useLayoutEffect(() => {
    dialogRef.current!.showModal();
    const row = rowRef.current!;
    row.scrollLeft = initialIndex * row.clientWidth;
  }, [initialIndex]);

  /**
   * Show the next or the previous photo.
   *
   * @param step - 1 for the next photo, -1 for the previous one.
   */
  const showNeighbor = (step: 1 | -1) => {
    const row = rowRef.current!;
    // `visibleIndex` can be outdated here if you press a key quickly.
    const nextIndex =
      (getVisibleIndex(row) + step + photos.length) % photos.length;
    row.scrollLeft = nextIndex * row.clientWidth;
  };

  /**
   * Move between photos with the arrow keys.
   *
   * @param event - The key press.
   */
  const moveWithArrowKeys = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    // The browser would also scroll the row by a few pixels.
    event.preventDefault();
    showNeighbor(event.key === "ArrowRight" ? 1 : -1);
  };

  /**
   * Close the view after a click on the empty space around a photo.
   *
   * @param event - The click.
   */
  const closeOutsidePhoto = (event: MouseEvent) => {
    const target = event.target as Element;
    if (!target.closest("img, button")) dialogRef.current!.close();
  };

  return (
    // The lint rule below expects that nobody can interact with a dialog. This one
    // can be used with the keyboard too, and Escape closes it.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      aria-label="Photos"
      onClose={onClose}
      onKeyDown={moveWithArrowKeys}
      onClick={closeOutsidePhoto}
      className={`
        m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-base-100
        text-base-content
      `}
    >
      <ul
        ref={rowRef}
        onScroll={(event) =>
          setVisibleIndex(getVisibleIndex(event.currentTarget))
        }
        className={`
          flex h-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden
          [scrollbar-width:none]
        `}
      >
        {photos.map(({ alt, full, width, height }) => (
          <li
            key={full}
            className={`
              flex w-full shrink-0 snap-center snap-always items-center
              justify-center
            `}
          >
            {/* Without `unoptimized`, Next.js would compress the photo again and
                make it look worse. */}
            <Image
              src={full}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              // As large as the window allows. The 7rem are the space above and
              // below the photo, for the close button and the counter.
              style={{
                width: `min(100vw - 2rem, (100dvh - 7rem) * ${width / height})`,
              }}
              className="h-auto bg-base-200"
            />
          </li>
        ))}
      </ul>
      <p
        aria-live="polite"
        className={`
          absolute top-7 left-6 text-[15px] leading-[22px] text-base-content/60
          tabular-nums
          sm:top-9 sm:left-10
          lg:top-8 lg:left-4
          xl:left-8
        `}
      >
        {visibleIndex + 1} / {photos.length}
      </p>
      {/* Exactly where the theme button is on the page below. */}
      <button
        type="button"
        onClick={() => dialogRef.current!.close()}
        aria-label="Close"
        className={`
          ${controlButton}
          top-5 right-4
          sm:top-7 sm:right-8
          lg:top-6 lg:right-2
          xl:right-6
        `}
      >
        <PiX className="h-[22px] w-[22px]" />
      </button>
      {/* The arrow buttons are hidden on touch screens, where you swipe, and in
          narrow windows, where they would cover the photo. */}
      <button
        type="button"
        onClick={() => showNeighbor(-1)}
        aria-label="Previous photo"
        className={`
          ${controlButton}
          top-1/2 left-2 hidden -translate-y-1/2
          lg:block
          xl:left-6
          lg:[@media(pointer:coarse)]:hidden
        `}
      >
        <PiCaretLeft className="h-[22px] w-[22px]" />
      </button>
      <button
        type="button"
        onClick={() => showNeighbor(1)}
        aria-label="Next photo"
        className={`
          ${controlButton}
          top-1/2 right-2 hidden -translate-y-1/2
          lg:block
          xl:right-6
          lg:[@media(pointer:coarse)]:hidden
        `}
      >
        <PiCaretRight className="h-[22px] w-[22px]" />
      </button>
    </dialog>
  );
};
