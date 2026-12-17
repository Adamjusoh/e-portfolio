"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export type TagTint = "blue" | "purple" | "green" | "amber" | "rose" | "gray";

const TINT_STYLES: Record<TagTint, React.CSSProperties> = {
  blue: { backgroundColor: "var(--tag-blue-bg)", color: "var(--tag-blue-fg)" },
  purple: { backgroundColor: "var(--tag-purple-bg)", color: "var(--tag-purple-fg)" },
  green: { backgroundColor: "var(--tag-green-bg)", color: "var(--tag-green-fg)" },
  amber: { backgroundColor: "var(--tag-amber-bg)", color: "var(--tag-amber-fg)" },
  rose: { backgroundColor: "var(--tag-rose-bg)", color: "var(--tag-rose-fg)" },
  gray: { backgroundColor: "var(--tag-gray-bg)", color: "var(--tag-gray-fg)" },
};

export function NotionTag({
  children,
  tint = "gray",
  className = "",
}: {
  children: React.ReactNode;
  tint?: TagTint;
  className?: string;
}) {
  return (
    <span
      style={TINT_STYLES[tint]}
      className={`inline-flex items-center rounded-[5px] px-1.5 py-0.5 font-mono text-[11px] font-medium leading-tight ${className}`}
    >
      {children}
    </span>
  );
}

export function NotionCallout({
  icon,
  title,
  children,
  className = "",
}: {
  icon: React.ReactNode;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--bg-subtle)] p-4 ${className}`}
    >
      <div className="mt-0.5 shrink-0 text-base leading-none">{icon}</div>
      <div className="min-w-0 flex-1 space-y-1">
        {title && (
          <p className="font-mono text-xs font-semibold text-[var(--ink)]">{title}</p>
        )}
        <div className="text-sm leading-relaxed text-[var(--ink-muted)]">{children}</div>
      </div>
    </div>
  );
}

export function NotionToggle({
  title,
  badge,
  defaultOpen = false,
  children,
}: {
  title: string;
  badge?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-md border border-[var(--border)] bg-[var(--bg)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--bg-subtle)]"
      >
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--ink)]">
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className="inline-flex text-[var(--ink-muted)]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </motion.span>
          <span>{title}</span>
        </div>
        {badge}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--border)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-muted)]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-mono text-[18px] font-bold leading-snug tracking-[-0.02em] text-[var(--ink)] ${className}`}
    >
      {children}
    </h2>
  );
}
