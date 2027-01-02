"use client";

import { useEffect } from "react";

import { cormorantGaramond } from "@/app/fonts";
import { Providers } from "@/app/providers";
import { TextLink } from "@/components/text-link";

/**
 * Page for an error that nothing else caught. It replaces the whole document.
 *
 * It uses as few components as possible, because any of them could be the cause
 * of the error.
 *
 * @param error - The captured error.
 * @param reset - Resets the error boundary and re-renders the segment.
 * @returns The error page.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className={cormorantGaramond.variable}>
      <body>
        <Providers>
          <main
            className={`
              flex min-h-screen flex-col items-center justify-center px-6
              text-center
            `}
          >
            <h1
              className={`
                font-heading text-[2rem] leading-[1.1] font-medium
                tracking-[-0.02em]
                sm:text-4xl sm:leading-[1.1]
              `}
            >
              Something broke
            </h1>
            <p
              className={`
                mt-4 text-base leading-[1.6] text-balance
                sm:text-[17px]
              `}
            >
              An unexpected error occurred. Try{" "}
              <button
                type="button"
                onClick={reset}
                className={`
                  cursor-pointer underline decoration-base-content/30
                  decoration-1 underline-offset-[3px] transition-colors
                  hover:text-accent hover:decoration-accent/50
                `}
              >
                reloading
              </button>
              , or head back <TextLink href="/">home</TextLink>.
            </p>
          </main>
        </Providers>
      </body>
    </html>
  );
}
