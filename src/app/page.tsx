import Link from "next/link";
import { PiArrowUpRight } from "react-icons/pi";

import { Footer } from "@/components/footer";
import { GrowingBranches } from "@/components/growing-branches";
import { Logo } from "@/components/logo";
import { Profile } from "@/components/profile";
import { TextLink } from "@/components/text-link";
import { TwoColumnLayout } from "@/components/two-column-layout";
import { getPosts } from "@/utils/supabase";

/**
 * A post or talk in the list "Writing and talks". Only the ones on other websites
 * have `hostedOn`.
 */
interface ListEntry {
  title: string;
  href: string;
  publishedAt: string;
  hostedOn?: string;
}

/** Posts and talks on other websites. */
const externalEntries: ListEntry[] = [
  {
    title: "Multi-cluster fine-tuning: where you start, not where you end up",
    href: "https://www.together.ai/blog/multi-cluster-fine-tuning",
    publishedAt: "2026-12-18",
    hostedOn: "the Together AI blog",
  },
  {
    title: "Inside the RL stack: custom rewards and losses, NeurIPS Expo",
    href: "https://neurips.cc/virtual/2026/loc/sydney/180231",
    publishedAt: "2026-12-06",
    hostedOn: "the NeurIPS site",
  },
  {
    title: "Together Post-Training: RL and SFT with your own training loop",
    href: "https://www.together.ai/blog/together-post-training",
    publishedAt: "2026-10-19",
    hostedOn: "the Together AI blog",
  },
  {
    title: "Tool calling, reasoning, and vision in Together Fine-tuning",
    href: "https://www.together.ai/blog/fine-tuning-update",
    publishedAt: "2026-03-18",
    hostedOn: "the Together AI blog",
  },
];

/**
 * Format a date as "Feb 2025".
 *
 * @param iso - ISO timestamp string.
 * @returns The formatted date string.
 */
const formatMonth = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * Home page with the bio and all posts and talks.
 *
 * @returns The Home page component.
 */
export default async function Home() {
  const posts = await getPosts();
  const ownEntries: ListEntry[] = posts.map(({ title, slug, created_at }) => ({
    title,
    href: `/writing/${slug}`,
    publishedAt: created_at,
  }));
  const entries = [...externalEntries, ...ownEntries].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );

  return (
    <div className="flex min-h-screen flex-col">
      <GrowingBranches />
      <TwoColumnLayout
        sideColumn={
          <>
            <h1>
              <Logo animated />
            </h1>
            <Profile />
          </>
        }
      >
        {/* Moves the bio up a little, so that it starts level with the logo. */}
        <main
          className={`
            min-w-0
            lg:-mt-1.25
          `}
        >
          <article
            className={`
              space-y-5 text-base leading-[1.6] text-pretty break-words
              sm:text-[17px]
            `}
          >
            <p>
              Hey, I&apos;m Gleb Khaykin, a staff platform engineer based in
              Amsterdam. These days, I work at{" "}
              <TextLink href="https://www.together.ai">Together AI</TextLink>,
              where I build infrastructure and tooling for post-training LLMs.
              Most recently, I led the design and implementation of{" "}
              <TextLink href="https://www.together.ai/post-training">
                Together Post-Training
              </TextLink>
              .
            </p>
            <p>
              Before that, I spent a few years at startups doing pretty much
              whatever it took to get ML into production. At{" "}
              <TextLink href="https://mlventures.ai/">Myna Labs</TextLink>, a
              small AI lab backed by the founder of the startups behind
              Snapchat&apos;s{" "}
              <TextLink href="https://techcrunch.com/2015/09/15/snapchat-looksery/">
                Lenses
              </TextLink>{" "}
              and{" "}
              <TextLink href="https://techcrunch.com/2020/01/03/snapchat-quietly-acquired-ai-factory-the-company-behind-its-new-cameos-feature-for-166m/">
                Cameos
              </TextLink>
              , I worked on the speech backend for our iOS and Android apps
              (text-to-speech and voice conversion, mostly). I also helped build
              a hybrid AI platform at{" "}
              <TextLink href="https://agblox.com/">AgBlox</TextLink>, where
              I&apos;d started out as a data scientist in quantitative finance.
              Back in 2021, I was still in my final year of college, working
              remotely with a team across the US and Canada.
            </p>
            <p>
              I was born on Sakhalin, an island just north of Japan, and studied{" "}
              <TextLink href="https://cs.hse.ru/en/">computer science</TextLink>{" "}
              and{" "}
              <TextLink href="https://economics.hse.ru/en/">finance</TextLink>{" "}
              at the Higher School of Economics in Moscow. I also spent two
              years there as a teaching assistant in probability, statistics,
              and machine learning, and passed{" "}
              <TextLink href="https://www.cfainstitute.org/">
                CFA Level I
              </TextLink>{" "}
              along the way.
            </p>
            <p>
              Outside of work, I&apos;m into strength training and{" "}
              <TextLink href="/photos">photography</TextLink>.
            </p>
          </article>

          <section className="mt-8">
            <h2
              className={`
                font-heading text-2xl leading-tight font-semibold tracking-tight
              `}
            >
              Writing and talks
            </h2>
            <ul className="mt-4 space-y-3">
              {entries.map(({ title, href, publishedAt, hostedOn }) => {
                const otherWebsiteProps = hostedOn && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                };
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      {...otherWebsiteProps}
                      className={`
                        group flex items-baseline justify-between gap-6
                      `}
                    >
                      <span
                        className={`
                          text-base text-pretty transition-colors
                          group-hover:text-accent
                          sm:text-[17px]
                        `}
                      >
                        {title}
                        {hostedOn && (
                          <>
                            <PiArrowUpRight
                              aria-hidden
                              className={`
                                ml-1.5 inline h-[13px] w-[13px] opacity-60
                              `}
                            />
                            <span className="sr-only"> (on {hostedOn})</span>
                          </>
                        )}
                      </span>
                      <time
                        dateTime={publishedAt}
                        className={`
                          shrink-0 text-[15px] text-base-content/60 tabular-nums
                        `}
                      >
                        {formatMonth(publishedAt)}
                      </time>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </main>
      </TwoColumnLayout>
      <Footer />
    </div>
  );
}
