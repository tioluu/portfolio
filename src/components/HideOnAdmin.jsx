"use client";

import { usePathname } from "next/navigation";

// The admin page has its own menu, so the site's header and footer step aside.
export default function HideOnAdmin({ children }) {
  return usePathname().startsWith("/admin") ? null : children;
}
