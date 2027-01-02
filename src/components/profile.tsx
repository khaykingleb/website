import type { IconBaseProps } from "react-icons";
import {
  PiEnvelopeSimple,
  PiFileText,
  PiLinkedinLogo,
  PiTelegramLogo,
  PiXLogo,
} from "react-icons/pi";
import { TbBrandGithub } from "react-icons/tb";

import { Avatar } from "@/components/avatar";

/**
 * The GitHub icon with the cat's head.
 *
 * The other icons are from the Phosphor set, but its GitHub icon is a whole cat,
 * which is hard to recognize. This one is from the Tabler set. Its lines are made
 * thinner to match the others.
 *
 * @param props - The size and color of the icon.
 * @returns The GithubLogo component.
 */
const GithubLogo = (props: IconBaseProps) => (
  <TbBrandGithub strokeWidth={1.5} {...props} />
);

const socials = [
  {
    href: "https://github.com/khaykingleb",
    label: "GitHub",
    Icon: GithubLogo,
  },
  {
    href: "https://linkedin.com/in/khaykingleb",
    label: "LinkedIn",
    Icon: PiLinkedinLogo,
  },
  {
    href: "https://twitter.com/khaykingleb",
    label: "X",
    Icon: PiXLogo,
  },
  {
    href: "https://t.me/blog_khaykingleb",
    label: "Telegram",
    Icon: PiTelegramLogo,
  },
  {
    href: "mailto:khaykingleb@gmail.com",
    label: "khaykingleb@gmail.com",
    Icon: PiEnvelopeSimple,
  },
];

/**
 * Photo with the social links and the CV. They are centered below the photo on
 * wide screens, and beside it on smaller ones.
 *
 * @returns The Profile component.
 */
export const Profile = () => (
  <div
    className={`
      mt-6 flex items-center gap-6
      lg:mt-7 lg:flex-col
    `}
  >
    <Avatar />
    <div
      className={`
        flex flex-col items-start gap-4
        lg:items-center
      `}
    >
      <ul className="flex items-center gap-4">
        {socials.map(({ href, label, Icon }) => (
          <li key={href}>
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                href.startsWith("mailto:") ? undefined : "noopener noreferrer"
              }
              aria-label={label}
              title={label}
              className={`
                -m-1.5 block p-1.5 transition-colors
                hover:text-accent
              `}
            >
              <Icon className="h-[22px] w-[22px]" />
            </a>
          </li>
        ))}
      </ul>
      <a
        href="/Gleb_Khaykin.pdf"
        target="_blank"
        className={`
          group -m-2 flex items-center gap-1.5 p-2 text-[15px] transition-colors
          hover:text-accent
        `}
      >
        <PiFileText className="h-[18px] w-[18px]" />
        <span
          className={`
            underline decoration-base-content/30 decoration-1
            underline-offset-[3px] transition-colors
            group-hover:decoration-accent/50
          `}
        >
          CV
        </span>
      </a>
    </div>
  </div>
);
