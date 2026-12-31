import { Metadata } from "next";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { ImMail4 } from "react-icons/im";

import { Avatar } from "@/app/about/components/avatar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const ABOUT_DESCRIPTION =
  "Staff platform engineer at Together AI, building ML infrastructure for " +
  "training and inference. Background, education, and how to reach me.";
const LINK_PREVIEW_IMAGE = {
  url: "/avatar-studio.webp",
  width: 1100,
  height: 1100,
  alt: "Portrait of Gleb Khaykin",
};

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: "https://khaykingleb.com/about",
  },
  openGraph: {
    title: "About — Gleb Khaykin",
    description: ABOUT_DESCRIPTION,
    type: "profile",
    url: "https://khaykingleb.com/about",
    images: [LINK_PREVIEW_IMAGE],
  },
  twitter: {
    card: "summary",
    title: "About — Gleb Khaykin",
    description: ABOUT_DESCRIPTION,
    images: [LINK_PREVIEW_IMAGE],
  },
};

const proseLink = `
  underline underline-offset-[3px] decoration-base-content/30 decoration-1
  transition-colors
  visited:decoration-base-content/20
  hover:decoration-base-content/70
`;

const socials = [
  {
    href: "mailto:khaykingleb@gmail.com",
    label: "khaykingleb@gmail.com",
    Icon: ImMail4,
  },
  {
    href: "https://twitter.com/khaykingleb",
    label: "X",
    Icon: FaSquareXTwitter,
  },
  {
    href: "https://github.com/khaykingleb",
    label: "GitHub",
    Icon: FaGithub,
  },
  {
    href: "https://linkedin.com/in/khaykingleb",
    label: "LinkedIn",
    Icon: FaLinkedin,
  },
  {
    href: "https://t.me/blog_khaykingleb",
    label: "Telegram",
    Icon: FaTelegram,
  },
];

/**
 * About page component.
 *
 * @returns The About page component.
 */
export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <div
        className={`
          mx-auto flex w-full max-w-[56rem] flex-1 flex-col px-6
          sm:px-10
          xl:px-16
        `}
      >
        <Header headerName="About" />
        <main
          className={`
            grid min-w-0 grid-cols-1 gap-3 pt-4
            lg:grid-cols-[240px_minmax(0,1fr)]
          `}
        >
          <aside
            className={`
              flex flex-col items-center gap-3
              lg:items-start
            `}
          >
            <Avatar />
            <div>
              <p
                className={`
                  flex items-center justify-center gap-x-0.5 text-sm
                  whitespace-nowrap text-base-content/75
                  lg:justify-start
                `}
              >
                <span>Infrastructure</span>
                <span
                  aria-hidden="true"
                  className="translate-y-px text-base-content/25"
                >
                  /
                </span>
                <span>Training</span>
                <span
                  aria-hidden="true"
                  className="translate-y-px text-base-content/25"
                >
                  /
                </span>
                <span>Inference</span>
              </p>
              <p
                className={`
                  mt-1 text-center text-sm text-base-content/55
                  lg:text-left
                `}
              >
                Amsterdam, The Netherlands
              </p>
            </div>
            <ul
              className={`
                flex items-center justify-center gap-2 pb-2 text-base-content/40
                lg:justify-start
              `}
            >
              {socials.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={label}
                    title={label}
                    className={`
                      block transition-colors
                      hover:text-base-content
                    `}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <article
            lang="en"
            className={`
              mx-auto w-full max-w-[32rem] min-w-0 space-y-3 text-[15px]
              leading-[1.55] break-words hyphens-auto text-base-content/85
              lg:mx-0 lg:max-w-none
            `}
          >
            <p>
              Hey, I&apos;m Gleb, a staff platform engineer at{" "}
              <a
                href="https://www.together.ai"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                Together AI
              </a>
              . I build infrastructure and tooling for our post-training
              services, and I led the design and implementation of the newest
              one,{" "}
              <a
                href="https://www.together.ai/blog/together-post-training"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                Together Post-Training
              </a>
              .
            </p>
            <p>
              Before that, I spent a few years at startups doing whatever it
              took to get ML into production: a speech backend for consumer iOS
              and Android apps at{" "}
              <a
                href="https://mlventures.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                Myna Labs
              </a>{" "}
              and a hybrid AI platform at{" "}
              <a
                href="https://agblox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                AgBlox
              </a>
              , where I started out as a data scientist in the final year of my
              bachelor&apos;s. Myna Labs came from the founder of the two
              startups behind Snapchat&apos;s{" "}
              <a
                href="https://en.wikipedia.org/wiki/Looksery"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                Lenses
              </a>{" "}
              and{" "}
              <a
                href="https://itmunch.com/snapchat-silently-obtained-ai-factory-the-company-behind-its-current-cameos-feature-for-166m/"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                Cameos
              </a>
              .
            </p>
            <p>
              I studied{" "}
              <a
                href="https://cs.hse.ru/en/"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                Computer Science
              </a>{" "}
              and{" "}
              <a
                href="https://economics.hse.ru/en/"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                Finance
              </a>{" "}
              at the Higher School of Economics in Moscow. While there, I also
              spent two years as a teaching assistant for probability,
              statistics, and machine learning courses, and passed{" "}
              <a
                href="https://www.cfainstitute.org/"
                target="_blank"
                rel="noopener noreferrer"
                className={proseLink}
              >
                CFA Level I
              </a>{" "}
              along the way. I still keep an active interest in quantitative
              finance and portfolio management.
            </p>
            <p>
              Here, I{" "}
              <Link href="/writing" className={proseLink}>
                write
              </Link>{" "}
              when I figure out something worth keeping or sharing. It&apos;s
              usually about systems, infrastructure, and technical rabbit holes
              from my work, though not always!
            </p>
          </article>
        </main>
      </div>
      <Footer />
    </div>
  );
}
