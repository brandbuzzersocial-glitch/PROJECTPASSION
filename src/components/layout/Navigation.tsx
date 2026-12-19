"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { isMenuGroup, type MenuGroup, type MenuItem, type MenuLink } from "@/config/site";
import { cn } from "@/lib/utils";
import { NavLink } from "./NavLink";

const itemBase =
  "relative flex items-center gap-1 whitespace-nowrap px-3 py-3.5 text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-accent after:transition-transform after:origin-left";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/**
 * The sticky top menu. Desktop: the approved menu with drop-downs (click, hover
 * or keyboard). Small screens: a horizontally scrolling row of direct links; the
 * full grouped menu lives in the ☰ drawer.
 */
export function Navigation({ menu, mobileLinks }: { menu: MenuItem[]; mobileLinks: MenuLink[] }) {
  const pathname = usePathname();
  // A menu opened on one page is closed by navigating: it only counts while the path matches.
  const [openState, setOpenState] = useState<{ index: number; path: string } | null>(null);
  const open = openState?.path === pathname ? openState.index : null;
  const setOpen = (index: number | null) => setOpenState(index === null ? null : { index, path: pathname });
  const navRef = useRef<HTMLElement>(null);

  // Close on outside click (Escape and focus leaving are handled per menu).
  useEffect(() => {
    if (open === null) return;
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenState(null);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  return (
    <nav ref={navRef} aria-label="Main menu" className="sticky top-0 z-40 border-y border-ink bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="container-page">
        {/* Desktop: drop-down menu */}
        <ul className="hidden items-center justify-center gap-1 lg:flex">
          {menu.map((item, i) =>
            isMenuGroup(item) ? (
              <DropdownItem
                key={item.label}
                group={item}
                open={open === i}
                active={item.items.some((l) => isActive(pathname, l.href))}
                pathname={pathname}
                onOpenChange={(next) => (next ? setOpen(i) : setOpenState((cur) => (cur?.index === i ? null : cur)))}
              />
            ) : (
              <li key={item.href}>
                <NavLink href={item.href} exact={item.href === "/"}>
                  {item.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        {/* Small screens: direct links, scroll sideways */}
        <ul className="scrollbar-none -mx-1 flex items-center gap-1 overflow-x-auto lg:hidden">
          {mobileLinks.map((l) => (
            <li key={l.href}>
              <NavLink href={l.href} exact={l.href === "/"}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function DropdownItem({
  group,
  open,
  active,
  pathname,
  onOpenChange,
}: {
  group: MenuGroup;
  open: boolean;
  active: boolean;
  pathname: string;
  onOpenChange: (open: boolean) => void;
}) {
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const canHover = useRef(false);

  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  const links = () => Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);

  function hover(next: boolean) {
    if (!canHover.current) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => onOpenChange(next), next ? 60 : 160);
  }

  function onButtonKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      onOpenChange(true);
      requestAnimationFrame(() => links()[0]?.focus());
    } else if (e.key === "Escape") {
      onOpenChange(false);
    }
  }

  function onPanelKey(e: KeyboardEvent<HTMLUListElement>) {
    const items = links();
    const index = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "Escape") {
      e.preventDefault();
      onOpenChange(false);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(index + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(index - 1 + items.length) % items.length]?.focus();
    }
  }

  return (
    <li
      className="relative"
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onOpenChange(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        onKeyDown={onButtonKey}
        className={cn(
          itemBase,
          active || open ? "text-ink" : "text-ink-soft hover:text-ink",
          active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
        )}
      >
        {group.label}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      <ul
        ref={panelRef}
        id={panelId}
        hidden={!open}
        onKeyDown={onPanelKey}
        className="absolute left-1/2 top-full z-50 min-w-60 -translate-x-1/2 border border-ink bg-paper py-2 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.35)]"
      >
        {group.items.map((l) => {
          const current = l.href === pathname;
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "block px-5 py-2.5 transition-colors hover:bg-paper-warm focus-visible:bg-paper-warm",
                  current && "bg-paper-warm",
                )}
              >
                <span className={cn("block text-[0.9375rem] font-medium", current ? "text-accent" : "text-ink")}>{l.label}</span>
                {l.description && <span className="mt-0.5 block text-[0.8125rem] text-muted">{l.description}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}
