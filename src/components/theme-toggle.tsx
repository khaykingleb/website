"use client";

import { useTheme } from "next-themes";
import { PiMoon, PiSun } from "react-icons/pi";

/**
 * Button that switches between the light and dark themes. Until its first use,
 * the site follows the theme of the device.
 *
 * The theme is known only in the browser, so CSS selects the icon. A choice in
 * React would not match the HTML from the server.
 *
 * @returns The ThemeToggle component.
 */
export const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className={`
        -m-2 cursor-pointer p-2 text-base-content/60 transition-colors
        hover:text-accent
      `}
    >
      <PiSun
        className={`
          h-[22px] w-[22px]
          in-data-[theme=dark]:hidden
        `}
      />
      <PiMoon
        className={`
          hidden h-[22px] w-[22px]
          in-data-[theme=dark]:block
        `}
      />
    </button>
  );
};
