"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site-config";
import { Logo } from "@/components/ui/Logo";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/case-studies", label: "Case studies", match: "/case-studies" },
  { href: "/#about", label: "My story" },
  { href: "/resources", label: "Resources", match: "/resources" },
  { href: "/blog", label: "Writing", match: "/blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [time, setTime] = React.useState<string>("");

  React.useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  // Close the mobile menu on navigation
  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="smp-container flex h-16 items-center justify-between md:h-[72px]">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${siteConfig.name} — home`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-canvas transition-transform group-hover:-rotate-6">
            <Logo size={24} className="h-6 w-6" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-body-sm font-semibold tracking-tight">{siteConfig.name}</span>
            <span className="smp-caption mt-1 hidden sm:block">Product Designer · BLR {time || "IST"}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = link.match ? pathname?.startsWith(link.match) : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-pill px-4 py-2 text-body-sm font-medium transition-colors hover:bg-surface-soft",
                  active && "bg-surface-soft"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className="smp-btn-primary ml-3 !min-h-[40px] !px-5 !py-2 !text-body-sm"
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className="smp-btn-icon md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-hairline bg-canvas md:hidden">
          <div className="smp-container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-body-lg font-medium hover:bg-surface-soft"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="smp-btn-primary mt-3 w-full">
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
