"use client";

import { forwardRef, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, House, Search, User, type LucideIcon } from "lucide-react";
import { ROUTES } from "@/constants";
import { cn } from "@/modules/shared/utils/cn";

type NavIcon = LucideIcon;

type TabItem = {
  href: string;
  icon: NavIcon;
  label: string;
};

const TABS: TabItem[] = [
  { href: ROUTES.HOME, icon: House, label: "Inicio" },
  { href: ROUTES.EXPLORER, icon: Search, label: "Explorar" },
  { href: ROUTES.FAVORITES, icon: Heart, label: "Favoritos" },
  { href: ROUTES.ACCOUNT, icon: User, label: "Cuenta" },
];

interface NavButtonProps {
  href: string;
  icon: NavIcon;
  label: string;
  isActive: boolean;
}

const NavButton = forwardRef<HTMLAnchorElement, NavButtonProps>(
  ({ href, icon: Icon, label, isActive }, ref) => (
    <Link
      ref={ref}
      href={href}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative z-10 flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-3.5 transition-all duration-200",
        isActive ? "scale-105 text-white" : "text-body hover:text-primary/80"
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "h-6 w-6",
          isActive && "drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.5)]"
        )}
      />
    </Link>
  )
);

NavButton.displayName = "NavButton";

export const BottomNav = () => {
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const activeIndex = useMemo(
    () =>
      TABS.findIndex((tab) => {
        if (tab.href === ROUTES.HOME) {
          return pathname === tab.href;
        }

        return pathname === tab.href || pathname.startsWith(`${tab.href}/`);
      }),
    [pathname]
  );

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const container = navRef.current;
      const activeTab = tabRefs.current[activeIndex];

      if (!container || !activeTab) {
        setIndicator({ left: 0, width: 0 });
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();

      setIndicator({
        left: tabRect.left - containerRect.left,
        width: tabRect.width,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);

    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeIndex]);

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed right-0 bottom-5 left-0 z-50 mx-auto h-15 max-w-[90%] rounded-full bg-[linear-gradient(90deg,#444451_0%,#4c4c4c_50%,#444451_100%)] p-px shadow-lg md:max-w-md"
    >
      <div
        ref={navRef}
        className="bg-surface/95 relative flex h-full items-center justify-between overflow-hidden rounded-full px-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]"
      >
        <motion.div
          layout
          aria-hidden="true"
          className="bg-stroke absolute top-1 bottom-1 rounded-full"
          animate={{ left: indicator.left, width: indicator.width }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 30,
            mass: 0.8,
          }}
        />

        {TABS.map((tab, index) => {
          const isActive = activeIndex === index;

          return (
            <NavButton
              key={tab.href}
              href={tab.href}
              icon={tab.icon}
              label={tab.label}
              isActive={isActive}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
            />
          );
        })}
      </div>
    </nav>
  );
};
