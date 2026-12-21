import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { profile } from "@/lib/content";

export default function SocialLinks() {
  const links = [
    { label: "GitHub", href: profile.github, Icon: IconBrandGithub },
    { label: "LinkedIn", href: profile.linkedin, Icon: IconBrandLinkedin },
    { label: "Email", href: `mailto:${profile.email}`, Icon: IconMail },
  ];

  return (
    <>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
          aria-label={label}
          className="text-light-outline transition-colors duration-state-change hover:text-light-on-surface dark:text-dark-outline dark:hover:text-dark-on-surface"
        >
          <Icon size={16} stroke={1.7} aria-hidden="true" />
        </a>
      ))}
    </>
  );
}
