import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Underlined link inside a text. A link to another website opens in a new tab.
 *
 * @param href - Where the link leads, for example "/photos" or a full address.
 * @param children - The text of the link.
 * @returns The TextLink component.
 */
export const TextLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => {
  const isOtherWebsite = href.startsWith("http");

  return (
    <Link
      href={href}
      target={isOtherWebsite ? "_blank" : undefined}
      rel={isOtherWebsite ? "noopener noreferrer" : undefined}
      className={`
        underline decoration-base-content/30 decoration-1 underline-offset-[3px]
        transition-colors
        visited:decoration-base-content/20
        hover:text-accent hover:decoration-accent/50
      `}
    >
      {children}
    </Link>
  );
};
