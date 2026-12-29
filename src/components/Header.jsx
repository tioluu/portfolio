"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/off-the-clock", label: "Off the clock" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <Link
        href="/"
        aria-label="tolu, home"
        className="py-2.5 font-mono font-medium"
      >
        <span className="text-accent">&gt;_</span> tolu
        <span className="text-accent">.</span>
      </Link>
      <nav aria-label="Main" className="flex gap-5 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`py-2.5 ${pathname === link.href ? "text-foreground" : "text-faint"}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
