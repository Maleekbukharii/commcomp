"use client";

import { FilePlus2, FileText, LayoutDashboard, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Logo } from "./logo";

const NAV = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analyses/new", label: "New analysis", icon: FilePlus2 },
  { href: "/analyses/sample", label: "Sample report", icon: FileText },
];

function CurrentNavLinks({ onNavigate }: { onNavigate: () => void }) {
  return <NavLinks pathname={usePathname()} onNavigate={onNavigate} />;
}

function NavLinks({ pathname, onNavigate }: {
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <ul className="space-y-1">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium ${
                active
                  ? "bg-brand-soft text-brand-dark"
                  : "text-muted hover:bg-canvas hover:text-ink"
              }`}
            >
              <Icon className="size-[1.125rem]" aria-hidden="true" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[15rem_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-40 border-b border-line bg-surface lg:h-dvh lg:border-b-0 lg:border-r print:hidden"
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-5">
          <Link href="/" onClick={() => setOpen(false)} className="rounded-md">
            <Logo />
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg hover:bg-canvas lg:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} px-3 pb-4 lg:block`}
        >
          {/* On /analyses/[id] the address isn't known at build time. */}
          <Suspense fallback={<NavLinks pathname="" onNavigate={() => setOpen(false)} />}>
            <CurrentNavLinks onNavigate={() => setOpen(false)} />
          </Suspense>
        </nav>
      </header>

      <main
        id="main"
        className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10"
      >
        {children}
      </main>
    </div>
  );
}
