"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ContactDialog } from "@/components/ContactDialog";

/** A button that opens the contact dialog. The dialog is portalled to <body> so no ancestor can clip it */
export function ContactButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {mounted && createPortal(<ContactDialog open={open} onClose={close} />, document.body)}
    </>
  );
}
