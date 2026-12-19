"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  side?: "left" | "top";
  className?: string;
}

/**
 * Accessible modal built on the native <dialog> element: focus is trapped and
 * restored by the browser, Escape closes it, and the page behind is inert.
 * Closes automatically on navigation and when a link inside is clicked.
 */
export function Drawer({ open, onClose, label, children, side = "left", className }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!open && dialog.open) dialog.close();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    onCloseRef.current();
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onClick={(e) => {
        // Backdrop click (the dialog element itself) or any link inside closes it.
        if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) onClose();
      }}
      className={cn(
        "m-0 max-h-none max-w-none bg-paper p-0 text-ink backdrop:bg-ink/50 backdrop:backdrop-blur-[2px]",
        side === "left"
          ? "h-dvh w-[min(22rem,88vw)] open:animate-[drawer-in_220ms_ease-out]"
          : "mx-auto mt-0 w-full max-w-3xl sm:mt-20 sm:rounded-sm",
        className,
      )}
    >
      <div className="flex justify-end p-2">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper-deep"
          aria-label="Close"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      {children}
      <style>{`@keyframes drawer-in{from{transform:translateX(-24px);opacity:0}to{transform:none;opacity:1}}`}</style>
    </dialog>
  );
}
