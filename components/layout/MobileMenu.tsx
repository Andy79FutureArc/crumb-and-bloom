"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Search, ShoppingBag, User, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useCart } from "@/components/cart/CartContext";
import { BrandMark } from "@/components/ui/BrandMark";

interface MobileMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({
  isOpen,
  pathname,
  onClose,
  triggerRef,
}: MobileMenuProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { totalCount } = useCart();

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = triggerRef.current;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  return (
    <div
      className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-200 ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <div
        className="absolute inset-0 bg-chocolate-deep/75"
        onClick={onClose}
      />
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`relative ml-auto flex h-full w-full max-w-xs flex-col justify-between border-l border-cream/25 bg-chocolate px-6 py-6 text-cream shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-cream/15 pb-5">
            <BrandMark href="/" size="sm" />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-cream"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Primary" className="mt-6 flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-cream text-chocolate font-semibold"
                      : "text-cream/90 hover:bg-cream/10"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-cream/15 pt-5">
          <div className="grid grid-cols-3 gap-2">
            <Link
              href="/shop"
              onClick={onClose}
              className="flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-2xl border border-cream/20 py-2.5 text-xs text-cream/90 hover:bg-cream/10"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Search</span>
            </Link>
            <Link
              href="/login"
              onClick={onClose}
              className="flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-2xl border border-cream/20 py-2.5 text-xs text-cream/90 hover:bg-cream/10"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span>Account</span>
            </Link>
            <Link
              href="/cart"
              onClick={onClose}
              className="flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-2xl border border-cream/20 py-2.5 text-xs text-cream/90 hover:bg-cream/10"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Bag ({totalCount})</span>
            </Link>
          </div>
          <p className="mt-4 text-center text-[11px] text-cream/60">
            Stage 1 Foundation Prototype
          </p>
        </div>
      </div>
    </div>
  );
}
