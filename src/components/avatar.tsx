import Image from "next/image";

/**
 * Round profile photo.
 *
 * @returns The Avatar component.
 */
export const Avatar = () => (
  <div
    className={`
      relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-base-200
      lg:h-54 lg:w-54
    `}
  >
    <Image
      src="/avatar-studio.webp"
      alt="Gleb Khaykin"
      fill
      loading="eager"
      sizes="(min-width: 1024px) 216px, 96px"
      className="object-cover"
    />
  </div>
);
