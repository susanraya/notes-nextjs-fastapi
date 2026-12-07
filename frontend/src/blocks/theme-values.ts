import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  AuthForm: {
    error: "text-xs text-red-600",
    field: "flex flex-col gap-1",
    form: "flex flex-col gap-3",
    input:
      "h-9 w-full px-2 text-sm bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    label: "text-[11px] font-semibold uppercase tracking-widest text-[var(--brand-fg-muted)]",
    link: "text-xs underline underline-offset-2 text-[var(--brand-fg)] hover:text-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    notice: "mt-3 text-xs text-[var(--brand-fg-muted)]",
    root: "mx-auto w-full max-w-sm bg-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] p-6 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    sso: "mt-4 flex flex-col gap-2 border-t-2 border-[var(--brand-primary)] pt-4",
    ssoButton:
      "h-9 w-full px-3 text-xs font-semibold uppercase tracking-widest bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    submit:
      "h-9 w-full px-3 text-xs font-semibold uppercase tracking-widest bg-[var(--brand-primary)] text-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] hover:bg-[var(--brand-neutral)] hover:border-[var(--brand-neutral)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2",
    title:
      "mb-5 text-xl font-bold tracking-tight text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
  },
  DataForm: {
    actions:
      "mt-4 flex items-center justify-end gap-2 border-t-2 border-[var(--brand-primary)] pt-3",
    checkbox:
      "h-4 w-4 accent-[var(--brand-primary)] border-2 border-[var(--brand-primary)] rounded-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    error: "text-xs text-red-600",
    field: "flex flex-col gap-1",
    input:
      "h-9 w-full px-2 text-sm bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    label: "text-[11px] font-semibold uppercase tracking-widest text-[var(--brand-fg-muted)]",
    notice: "text-xs text-[var(--brand-fg-muted)]",
    root: "w-full bg-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] p-5 flex flex-col gap-3 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    select:
      "h-9 w-full px-2 text-sm bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    submit:
      "h-9 px-4 text-xs font-semibold uppercase tracking-widest bg-[var(--brand-primary)] text-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] hover:bg-[var(--brand-neutral)] hover:border-[var(--brand-neutral)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2",
    textarea:
      "min-h-24 w-full px-2 py-1.5 text-sm bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
  },
  DataList: {
    action:
      "h-8 px-2 text-xs font-semibold uppercase tracking-widest bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    badge:
      "px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[var(--brand-accent)] border-2 border-[var(--brand-accent)] rounded-[var(--brand-radius)]",
    empty: "px-3 py-10 text-center text-sm uppercase tracking-wider text-[var(--brand-fg-muted)]",
    error: "px-3 py-4 text-sm text-red-600 border-t-2 border-[var(--brand-primary)]",
    image:
      "h-9 w-9 object-cover border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)]",
    item: "flex items-center gap-3 px-3 py-2 hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    itemMeta: "ml-auto text-xs tabular-nums text-[var(--brand-fg-muted)]",
    itemSubtitle: "text-xs text-[var(--brand-fg-muted)]",
    itemTitle:
      "text-sm font-semibold tracking-tight text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    list: "divide-y divide-[var(--brand-border)]",
    root: "w-full bg-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    search:
      "h-8 w-full px-2 text-sm bg-[var(--brand-surface)] text-[var(--brand-fg)] border-b-2 border-[var(--brand-primary)] rounded-none placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    skeleton: "h-9 w-full bg-[var(--brand-hover)] rounded-[var(--brand-radius)] animate-pulse",
  },
  DataTable: {
    cell: "px-3 py-1.5 align-middle text-[var(--brand-fg)] tabular-nums",
    empty: "px-3 py-10 text-center text-sm uppercase tracking-wider text-[var(--brand-fg-muted)]",
    error: "px-3 py-4 text-sm text-red-600 border-t-2 border-[var(--brand-primary)]",
    filter:
      "h-8 px-2 text-xs uppercase tracking-wider bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    head: "border-b-2 border-[var(--brand-primary)]",
    headCell:
      "px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-widest text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    pageButton:
      "h-8 min-w-8 px-2 text-xs uppercase tracking-wider bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] disabled:opacity-40",
    pagination:
      "flex items-center justify-end gap-2 px-3 py-2 border-t-2 border-[var(--brand-primary)]",
    root: "w-full bg-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    row: "border-b border-[var(--brand-border)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    search:
      "h-8 w-64 px-2 text-sm bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    skeleton: "h-4 w-full bg-[var(--brand-hover)] rounded-[var(--brand-radius)] animate-pulse",
    table: "w-full border-collapse text-sm tabular-nums",
    toolbar:
      "flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-[var(--brand-primary)]",
  },
};
