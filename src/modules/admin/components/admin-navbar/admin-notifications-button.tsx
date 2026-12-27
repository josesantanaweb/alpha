"use client";

import { useEffect, useId, useRef, useState, type ReactElement } from "react";
import {
  Bell,
  CreditCard,
  MessageSquare,
  Package,
  ShoppingBag,
} from "lucide-react";
import { ADMIN_NOTIFICATIONS } from "@/constants";
import { cn } from "@/modules/shared/utils/cn";

const NOTIFICATION_ICONS = {
  ORDER: ShoppingBag,
  STOCK: Package,
  REVIEW: MessageSquare,
  PAYMENT: CreditCard,
};

export const AdminNotificationsButton = (): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const unreadCount = ADMIN_NOTIFICATIONS.filter(
    (notification) => !notification.read
  ).length;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        title="Notificaciones"
        aria-label={
          unreadCount > 0
            ? `Notificaciones, ${unreadCount} sin leer`
            : "Notificaciones"
        }
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((current) => !current)}
        className={cn(
          "text-body hover:bg-canvas hover:text-foreground focus-visible:outline-foreground relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
          isOpen && "bg-canvas text-foreground"
        )}
      >
        <Bell size={18} aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="bg-foreground text-canvas absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[10px] font-semibold"
          >
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label="Notificaciones"
          className="bg-surface border-stroke fixed top-16 right-4 z-50 w-[calc(100vw-2rem)] max-w-90 overflow-hidden rounded-xl border shadow-2xl shadow-black/30 sm:absolute sm:top-[calc(100%+0.75rem)] sm:right-0 sm:w-90"
        >
          <header className="border-stroke flex items-center justify-between gap-4 border-b px-4 py-4">
            <div>
              <h2 className="text-foreground text-sm font-semibold">
                Notificaciones
              </h2>
              <p className="text-body mt-1 text-xs">
                Actividad reciente de Aura
              </p>
            </div>
            {unreadCount > 0 && (
              <span className="bg-canvas text-body rounded-full px-2.5 py-1 text-[11px] font-medium">
                {unreadCount} nuevas
              </span>
            )}
          </header>

          <div className="max-h-[65vh] overflow-y-auto">
            {ADMIN_NOTIFICATIONS.map((notification) => {
              const Icon = NOTIFICATION_ICONS[notification.type];

              return (
                <article
                  key={notification.id}
                  role="menuitem"
                  tabIndex={0}
                  className={cn(
                    "border-stroke hover:bg-canvas focus-visible:outline-foreground flex gap-3 border-b px-4 py-4 transition-colors last:border-0 focus-visible:outline-2 focus-visible:-outline-offset-2",
                    !notification.read && "bg-canvas/60"
                  )}
                >
                  <span className="border-stroke bg-canvas text-foreground flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border">
                    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-foreground text-xs font-semibold">
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span
                          className="bg-foreground mt-1 h-1.5 w-1.5 shrink-0 rounded-full"
                          aria-label="No leída"
                        />
                      )}
                    </div>
                    <p className="text-body mt-1.5 text-xs leading-5">
                      {notification.description}
                    </p>
                    <time className="text-body/70 mt-2 block text-[11px]">
                      {notification.time}
                    </time>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
