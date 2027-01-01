import { getTexts } from "@/lib/content";

const items = [
  {
    label: "GitHub",
    textKey: "contact.github",
    icon: (
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    ),
  },
  {
    label: "LinkedIn",
    textKey: "contact.linkedin",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "Twitter",
    textKey: "contact.twitter",
    icon: (
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    ),
  },
  {
    label: "CV ↓",
    ariaLabel: "Download CV",
    href: "/Ipinnuoluwa-Babalola-CV.pdf",
    download: true,
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M12 12v6" />
        <path d="M9 15l3 3 3-3" />
      </>
    ),
  },
  {
    label: "Email",
    textKey: "contact.email",
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" />
      </>
    ),
  },
];

function Sprout() {
  return (
    <svg
      width="22"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="#3FB37F"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M4 22h16" stroke="#5E5E5E" />
      <path className="sprout-stem" d="M12 22V9" />
      <path
        className="sprout-leaf-1"
        d="M12 14c-3 0-5-2-5-5 3 0 5 2 5 5z"
        fill="#3FB37F"
      />
      <path
        className="sprout-leaf-2"
        d="M12 10c0-3 2-5 5-5 0 3-2 5-5 5z"
        fill="#3FB37F"
      />
    </svg>
  );
}

export default async function Footer() {
  const texts = await getTexts();
  const email = texts["contact.email"];
  const links = items.map((item) =>
    item.textKey === "contact.email"
      ? { ...item, label: email, href: `mailto:${email}` }
      : { ...item, href: item.href ?? texts[item.textKey] },
  );

  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line pt-4 text-sm text-faint">
      <div className="flex flex-wrap gap-x-5 max-[560px]:-ml-[11px] max-[560px]:gap-x-0">
        {links.map((link) => (
          <a
            key={link.textKey ?? link.href}
            href={link.href}
            download={link.download}
            aria-label={link.ariaLabel ?? link.label}
            className="inline-flex items-center justify-center py-3 text-foreground hover:text-accent max-[560px]:size-11 max-[560px]:p-0"
          >
            <svg
              className="hidden max-[560px]:block"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {link.icon}
            </svg>
            <span className="max-[560px]:hidden">{link.label}</span>
          </a>
        ))}
      </div>
      <span className="inline-flex items-center gap-2 font-mono">
        <Sprout />
        v2.0
      </span>
    </footer>
  );
}
