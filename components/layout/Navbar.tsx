"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useCart } from "@/components/cart/CartContext";
import { BrandMark } from "@/components/ui/BrandMark";
import { MobileMenu } from "@/components/layout/MobileMenu";

function NavbarShell({ pathname }: { pathname: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { totalCount, openDrawer } = useCart();

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-6 glass-panel-blur">
          <BrandMark href="/" />

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname !== "" &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`cb-interactive-lift rounded-full px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream ${
                    isActive
                      ? "bg-cream/85 text-chocolate font-semibold shadow-sm"
                      : "text-cream/95 hover:bg-cream/15"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/shop"
              aria-label="Search bakery menu"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-cream/90 transition-opacity hover:bg-cream/15 focus-visible:outline-2 focus-visible:outline-cream sm:inline-flex"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <Link
              href="/login"
              aria-label="Account sign in"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-cream/90 transition-opacity hover:bg-cream/15 focus-visible:outline-2 focus-visible:outline-cream sm:inline-flex"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping bag, ${totalCount} ${totalCount === 1 ? "item" : "items"}`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-cream/95 hover:bg-cream/15 focus-visible:outline-2 focus-visible:outline-cream"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-cream px-1 text-[10px] font-bold text-chocolate"
              >
                {totalCount}
              </span>
            </button>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream/15 focus-visible:outline-2 focus-visible:outline-cream lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        pathname={pathname}
        onClose={() => setMobileOpen(false)}
        triggerRef={triggerRef}
      />
    </>
  );
}

function NavbarWithPathname() {
  const pathname = usePathname();
  return <NavbarShell pathname={pathname} />;
}

export function Navbar() {
  return (
    <Suspense fallback={<NavbarShell pathname="" />}>
      <NavbarWithPathname />
    </Suspense>
  );
}
