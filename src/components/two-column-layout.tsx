import { ReactNode } from "react";

import { ThemeToggle } from "@/components/theme-toggle";

/**
 * Two-column layout of the home page, the posts, and the 404 page. The logo and
 * the text stay in the same place when you go from one to another.
 *
 * Wide screens show the side column, which is as wide as the photo, and the main
 * column next to it. The side column stays in place while the main one scrolls.
 * On smaller screens it goes above the main column.
 *
 * @param sideColumn - The content of the side column, starting with the logo.
 * @param children - The content of the main column.
 * @returns The TwoColumnLayout component.
 */
export const TwoColumnLayout = ({
  sideColumn,
  children,
}: {
  sideColumn: ReactNode;
  children: ReactNode;
}) => (
  <div
    className={`
      relative mx-auto flex w-full max-w-[45rem] flex-1 flex-col gap-8 px-6 pt-6
      pb-6
      sm:px-10 sm:pt-8
      lg:static lg:grid lg:max-w-[62.5rem] lg:grid-cols-[13.5rem_minmax(0,1fr)]
      lg:gap-16 lg:pt-16
    `}
  >
    {/* Side column. The contents list of a post lies on top of it, so without the
        z-index nobody could click the logo. */}
    <div className={`lg:sticky lg:top-16 lg:z-10 lg:self-start`}>
      {sideColumn}
    </div>

    {/* Theme toggle, in the top right corner. On small screens it is the corner of
        this layout. On wide screens it is the corner of the whole page, because
        `lg:static` above turns off `relative`. */}
    <div
      className={`
        absolute top-7 right-6
        sm:top-9 sm:right-10
        lg:top-16 lg:right-4
        xl:right-8
      `}
    >
      <ThemeToggle />
    </div>

    {/* Main column. */}
    {children}
  </div>
);
