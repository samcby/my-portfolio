import { FaGithub, FaLinkedin, FaOrcid } from "react-icons/fa";

const profiles = [
  { label: "GitHub", href: "https://github.com/samcby", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bingyu-chen-b85b36324/", icon: FaLinkedin },
  { label: "ORCID", href: "https://orcid.org/my-orcid?orcid=0009-0002-0844-408X", icon: FaOrcid },
];

export default function SocialLinks() {
  return profiles.map(({ label, href, icon: Icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Sam Chen on ${label}`}
      title={label}
      className="icon-button"
    >
      <Icon className="size-5" aria-hidden="true" />
    </a>
  ));
}
