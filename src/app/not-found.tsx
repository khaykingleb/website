import { Footer } from "@/components/footer";
import { GrowingBranches } from "@/components/growing-branches";
import { Logo } from "@/components/logo";
import { TextLink } from "@/components/text-link";
import { TwoColumnLayout } from "@/components/two-column-layout";

/**
 * 404 page rendered for routes that don't resolve to a page.
 *
 * @returns The not-found page.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <GrowingBranches />
      <TwoColumnLayout sideColumn={<Logo />}>
        {/* The margin is as wide as the side column and the gap next to it.
            It centers the text on the screen instead of in the main column. */}
        <main
          className={`
            flex flex-1 flex-col items-center justify-center text-center
            lg:-ml-70
          `}
        >
          <h1
            className={`
              font-heading text-[2rem] leading-[1.1] font-medium
              tracking-[-0.02em]
              sm:text-4xl sm:leading-[1.1]
            `}
          >
            Page not found
          </h1>
          <p
            className={`
              mt-4 text-base leading-[1.6] text-balance
              sm:text-[17px]
            `}
          >
            The link is broken, or the page has moved.{" "}
            <TextLink href="/">Head back home</TextLink>.
          </p>
        </main>
      </TwoColumnLayout>
      <Footer />
    </div>
  );
}
