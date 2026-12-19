"use client";

import { useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { Drawer } from "./Drawer";

/** Hamburger trigger + drawer. The menu contents are server-rendered and passed in as children. */
export function MobileNavigation({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper-deep lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} label="Site menu">
        {children}
      </Drawer>
    </>
  );
}
