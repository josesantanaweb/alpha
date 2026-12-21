"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { ROUTES } from "@/constants";
import { CartButton } from "@/modules/shared/components/cart-button";
import { Logo } from "@/modules/shared/components/ui/logo";

const MENU_ITEMS = [
  { label: "Inicio", href: ROUTES.HOME },
  { label: "Explorar", href: ROUTES.EXPLORER },
  { label: "Favoritos", href: ROUTES.FAVORITES },
  { label: "Mis órdenes", href: ROUTES.ORDERS },
  { label: "Cuenta", href: ROUTES.ACCOUNT },
  { label: "Blog", href: ROUTES.BLOG },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-surface fixed top-0 right-0 left-0 z-50 mx-auto h-17 md:max-w-md">
        <div className="flex h-full items-center justify-between px-5">
          <button
            type="button"
            className="cursor-pointer text-white"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
          <Logo />
          <div className="flex items-center gap-3">
            <CartButton />
          </div>
        </div>
      </header>
      {isMenuOpen && (
        <nav
          id="main-navigation"
          aria-label="Menú principal"
          className="bg-surface fixed top-17 right-0 left-0 z-40 mx-auto flex flex-col border-y border-white/10 px-5 py-3 shadow-lg md:max-w-md"
        >
          {MENU_ITEMS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="hover:text-primary rounded-md px-3 py-3 text-sm font-medium text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
};
