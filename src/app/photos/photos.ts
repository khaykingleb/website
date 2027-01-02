import manifest from "./photos.json";

/**
 * A photo and the addresses of its two files.
 *
 * `full` is the whole photo, and `square` is a part of it, cropped by hand for the
 * grid. `width` and `height` are the size of `full` in pixels.
 */
export interface Photo {
  alt: string;
  full: string;
  square: string;
  width: number;
  height: number;
}

/**
 * All photos, in the order of the page.
 *
 * The order in photos.json is chosen by hand, so it must not be sorted by id. The
 * site does not use `crop`. It says which part of the original photo the square
 * shows, and is needed to cut the square again.
 */
export const photos: Photo[] = manifest.map(
  ({ alt, full, square, width, height }) => ({
    alt,
    full: `/photos/${full}`,
    square: `/photos/${square}`,
    width,
    height,
  }),
);
