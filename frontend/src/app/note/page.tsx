"use client";
// Generated screens hold state and handle events, which a server component
// cannot do. Next.js renders on the server unless a module says otherwise.

// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Input, Textarea, Label, Badge, Table, THead, TBody, TR, TH, TD, Separator, Empty } = UI;
const { ArrowLeft, Check, Clock, Trash, AlertCircle, FileText } = Icons;

const NOTE_TEXT = `Loft at Zeeburgerdijk 112
Viewed Thursday 4 December, 18:30, with the agent Hilde Mons.

Good: south-facing balcony, boiler replaced in 2024, bike storage in the basement.
Not good: tram noise until about midnight, the kitchen tap drips, no washing machine point in the bathroom.

Asking 465,000. The flat below sold for 441,000 in September.
Ask about: the monthly service charge, who pays for the roof work in spring, whether the bike shed is shared with number 114.

Second viewing: Tuesday 9 December, 11:00. Bring the tape measure and the list from the mortgage adviser.`;

const RECOVERED_TEXT = NOTE_TEXT.replace(
  "Second viewing:",
  "Energy label: the agent said C, the listing says B. Get it in writing.\n\nSecond viewing:"
);

const NOTE = {
  id: "n-0412",
  created: "28 Nov 2026, 20:07",
  edited: "7 Dec 2026, 09:14",
  text: NOTE_TEXT,
};

const DRAFT = { at: "6 Dec 2026, 22:41", text: RECOVERED_TEXT };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function stamp(d) {
  const p = (n) => String(n).padStart(2, "0");
  return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() + ", " + p(d.getHours()) + ":" + p(d.getMinutes());
}

export default function Screen() {
  const navigate = useNavigate();
  const ink = brand.primaryColor;
  const muted = brand.neutralColor;
  const accent = brand.accentColor;
  const box = { border: "2px solid " + ink, borderRadius: brand.radius };

  const [phase, setPhase] = React.useState("loading"); // loading | ready | deleted
  const [text, setText] = React.useState(NOTE.text);
  const [baseline, setBaseline] = React.useState(NOTE.text);
  const [edited, setEdited] = React.useState(NOTE.edited);
  const [saving, setSaving] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const [error, setError] = React.useState("");
  const [draftOpen, setDraftOpen] = React.useState(true);
  const [confirming, setConfirming] = React.useState(false);
  const timers = React.useRef([]);

  const focusById = (id) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(id);
    if (el && el.focus) el.focus();
  };

  React.useEffect(() => {
    const t = setTimeout(() => setPhase("ready"), 650);
    timers.current.push(t);
    return () => timers.current.forEach(clearTimeout);
  }, []);

  React.useEffect(() => {
    if (confirming) focusById("confirm-keep");
  }, [confirming]);

  const dirty = text !== baseline;
  const firstLine = text.split("\n")[0].trim();
  const title = firstLine || "Untitled note";
  const snippet = text.split("\n").slice(1).map((l) => l.trim()).filter(Boolean)[0] || "";
  const chars = text.length;
  const lines = text.split("\n").length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const num = (n) => n.toLocaleString("en-GB");

  const save = () => {
    if (!text.trim()) {
      setStatus("");
      setError("This note has no text. Type at least one line to save it, or delete the note.");
      focusById("note-text");
      return;
    }
    setError("");
    setStatus("");
    setSaving(true);
    const t = setTimeout(() => {
      setSaving(false);
      setBaseline(text);
      setEdited(stamp(new Date()));
      setStatus("Saved to this browser. It is now the most recent note in your list.");
    }, 550);
    timers.current.push(t);
  };

  const revert = () => {
    setText(baseline);
    setError("");
    setStatus("Changes dropped. The note is back to the last saved text.");
  };

  const onKey = (e) => {
    if (e.key === "Escape" && confirming) {
      e.stopPropagation();
      setConfirming(false);
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      save();
    }
  };

  const Label2 = ({ children, ...rest }) => (
    <span className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: muted }} {...rest}>
      {children}
    </span>
  );

  const styles = `
    .nt-focus:focus-visible { outline: 2px solid var(--nt-ink); outline-offset: 2px; }
    @keyframes nt-rise { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
    .nt-enter { animation: nt-rise 180ms ease-out both; }
    @keyframes nt-pulse { 0%,100% { opacity: 1; } 50% { opacity: .45; } }
    .nt-skel { animation: nt-pulse 1.1s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) { .nt-enter, .nt-skel { animation: none; } }
  `;

  const wrap = {
    fontFamily: brand.fontBody,
    color: ink,
    backgroundColor: brand.backgroundColor,
    "--nt-ink": ink,
  };

  if (phase === "deleted") {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 md:px-8" style={wrap}>
        <style>{styles}</style>
        <h1 className="sr-only">Note deleted</h1>
        <div style={box} className="nt-enter p-2">
          <Empty
            title="Note deleted"
            description="The Zeeburgerdijk viewing note is gone from this browser. Nothing was kept on a server, so there is no copy to bring back."
            action={
              <Button className="nt-focus" style={{ backgroundColor: ink, color: brand.backgroundColor, borderRadius: brand.radius }} onClick={() => navigate("notes")}>
                Back to all notes
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  const loading = phase === "loading";

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-8" style={wrap} onKeyDown={onKey}>
      <style>{styles}</style>

      <Button
        variant="ghost"
        className="nt-focus -ml-2 mb-4 h-11 gap-2 px-2 text-sm"
        style={{ color: muted, borderRadius: brand.radius }}
        onClick={() => navigate("notes")}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        All notes
      </Button>

      <header className="flex flex-col gap-4 border-b-2 pb-5 md:flex-row md:items-end md:justify-between" style={{ borderColor: ink }}>
        <div className="min-w-0">
          <h1
            className="text-3xl font-bold tracking-tight md:text-[34px]"
            style={{ fontFamily: brand.fontHeading, color: loading ? muted : firstLine ? ink : muted }}
          >
            {loading ? "Opening note" : title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>
            <span>Last edited {loading ? "—" : edited}</span>
            <span className="border-l-2 pl-4" style={{ borderColor: "rgba(17,17,17,0.15)" }}>
              Stored on this device
            </span>
            {dirty && !loading ? (
              <Badge variant="accent" style={{ borderRadius: brand.radius }}>Unsaved changes</Badge>
            ) : null}
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            className="nt-focus h-11"
            style={{ border: "2px solid " + ink, borderRadius: brand.radius, color: ink, backgroundColor: brand.backgroundColor, opacity: dirty && !loading ? 1 : 0.4 }}
            disabled={!dirty || loading}
            onClick={revert}
          >
            Drop changes
          </Button>
          <Button
            className="nt-focus h-11 min-w-[9.5rem] gap-2"
            style={{ backgroundColor: ink, color: brand.backgroundColor, borderRadius: brand.radius, opacity: dirty && !saving && !loading ? 1 : 0.45 }}
            disabled={!dirty || saving || loading}
            onClick={save}
          >
            {saving ? <Clock size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
            {saving ? "Saving" : "Save note"}
          </Button>
        </div>
      </header>

      {confirming ? (
        <div className="nt-enter mt-5 p-4 md:flex md:items-center md:justify-between md:gap-6" role="alertdialog" aria-label="Confirm deleting this note" style={{ border: "2px solid " + accent, borderRadius: brand.radius }}>
          <p className="text-sm leading-6">
            <span className="font-semibold" style={{ color: accent }}>Delete "{title}"?</span>{" "}
            <span style={{ color: ink }}>The text is removed from this browser straight away. There is no backup and no undo.</span>
          </p>
          <div className="mt-3 flex gap-2 md:mt-0 md:shrink-0">
            <Button
              id="confirm-keep"
              variant="secondary"
              className="nt-focus h-11"
              style={{ border: "2px solid " + ink, borderRadius: brand.radius, backgroundColor: brand.backgroundColor, color: ink }}
              onClick={() => setConfirming(false)}
            >
              Keep note
            </Button>
            <Button
              className="nt-focus h-11 gap-2"
              style={{ backgroundColor: accent, color: "#ffffff", borderRadius: brand.radius }}
              onClick={() => { setConfirming(false); setPhase("deleted"); }}
            >
              <Trash size={16} aria-hidden="true" />
              Delete note
            </Button>
          </div>
        </div>
      ) : null}

      {draftOpen && !loading ? (
        <div className="nt-enter mt-5 flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between" style={box}>
          <p className="flex items-start gap-2 text-sm leading-6">
            <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
            <span>
              This browser still holds text you typed on {DRAFT.at} that was never saved. Keep it, or carry on with the saved version.
            </span>
          </p>
          <div className="flex shrink-0 gap-2">
            <Button
              variant="secondary"
              className="nt-focus h-11"
              style={{ border: "2px solid " + ink, borderRadius: brand.radius, backgroundColor: brand.backgroundColor, color: ink }}
              onClick={() => { setDraftOpen(false); setStatus("Unsaved text from " + DRAFT.at + " discarded."); }}
            >
              Discard it
            </Button>
            <Button
              className="nt-focus h-11"
              style={{ backgroundColor: ink, color: brand.backgroundColor, borderRadius: brand.radius }}
              onClick={() => { setText(DRAFT.text); setDraftOpen(false); setError(""); setStatus("Unsaved text restored. Save the note to keep it."); }}
            >
              Keep that text
            </Button>
          </div>
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          <div className="mb-2 flex items-end justify-between gap-4">
            <div>
              <Label htmlFor="note-text"><Label2>Note text</Label2></Label>
              <p className="mt-1 text-sm" style={{ color: muted }}>The first line becomes the title. Plain text only.</p>
            </div>
            <span className="text-sm" style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>
              {loading ? "—" : num(chars) + " characters"}
            </span>
          </div>

          {loading ? (
            <div style={box} className="p-4" aria-hidden="true">
              <div className="nt-skel space-y-3">
                {[88, 70, 96, 60, 92, 48, 80].map((w, i) => (
                  <div key={i} style={{ width: w + "%", height: 12, backgroundColor: "rgba(17,17,17,0.12)" }} />
                ))}
              </div>
            </div>
          ) : (
            <Textarea
              id="note-text"
              className="nt-focus w-full min-h-[21rem] resize-y p-4 text-[15px] leading-7"
              style={{ ...box, backgroundColor: brand.backgroundColor, color: ink, fontFamily: brand.fontBody }}
              value={text}
              aria-describedby={error ? "note-error" : "note-help"}
              aria-invalid={error ? true : undefined}
              onChange={(e) => { setText(e.target.value); if (error) setError(""); if (status) setStatus(""); }}
            />
          )}

          {error ? (
            <p id="note-error" role="alert" className="nt-enter mt-2 flex items-start gap-2 p-3 text-sm leading-6" style={{ border: "2px solid " + accent, borderRadius: brand.radius, color: accent }}>
              <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
              {error}
            </p>
          ) : (
            <p id="note-help" className="mt-2 text-sm" style={{ color: muted }}>
              {loading ? "Reading this note from the browser's storage." : "Press Ctrl and S, or Command and S, to save without leaving the keyboard."}
            </p>
          )}

          <p role="status" aria-live="polite" className="mt-2 min-h-[1.25rem] text-sm font-medium">
            {saving ? "Saving to this device." : status}
          </p>

          <section aria-labelledby="preview-h" className="mt-8">
            <h2 id="preview-h"><Label2>In your notes list</Label2></h2>
            <p className="mt-1 text-sm" style={{ color: muted }}>The row you will see on the notes screen, updating as you type.</p>
            <div className="mt-3 flex items-start justify-between gap-4 p-3" style={box}>
              <div className="min-w-0">
                <p className="truncate font-semibold" style={{ color: firstLine ? ink : muted }}>{loading ? "—" : title}</p>
                <p className="mt-0.5 truncate text-sm" style={{ color: muted }}>
                  {loading ? "" : snippet || "No further lines yet."}
                </p>
              </div>
              <p className="shrink-0 text-xs" style={{ color: dirty ? accent : muted, fontVariantNumeric: "tabular-nums" }}>
                {loading ? "" : dirty ? "Unsaved" : edited}
              </p>
            </div>
          </section>
        </div>

        <aside className="lg:pl-6 lg:border-l-2" style={{ borderColor: "rgba(17,17,17,0.15)" }}>
          <h2 className="mb-3"><Label2>This note</Label2></h2>
          <div style={box}>
            <Table style={{ fontVariantNumeric: "tabular-nums" }}>
              <THead>
                <TR>
                  <TH scope="col">Detail</TH>
                  <TH scope="col">Value</TH>
                </TR>
              </THead>
              <TBody>
                <TR><TH scope="row" className="font-normal" style={{ color: muted }}>Created</TH><TD>{NOTE.created}</TD></TR>
                <TR><TH scope="row" className="font-normal" style={{ color: muted }}>Last edited</TH><TD>{loading ? "—" : edited}</TD></TR>
                <TR><TH scope="row" className="font-normal" style={{ color: muted }}>Lines</TH><TD>{loading ? "—" : num(lines)}</TD></TR>
                <TR><TH scope="row" className="font-normal" style={{ color: muted }}>Words</TH><TD>{loading ? "—" : num(words)}</TD></TR>
                <TR><TH scope="row" className="font-normal" style={{ color: muted }}>Characters</TH><TD>{loading ? "—" : num(chars)}</TD></TR>
                <TR><TH scope="row" className="font-normal" style={{ color: muted }}>Kept in</TH><TD>This browser</TD></TR>
              </TBody>
            </Table>
          </div>

          <p className="mt-4 text-sm leading-6" style={{ color: muted }}>
            Nothing here leaves this device. Clearing the browser's site data removes this note for good.
          </p>
          <Button
            variant="ghost"
            className="nt-focus mt-1 h-11 -ml-2 gap-2 px-2 text-sm underline"
            style={{ color: ink, borderRadius: brand.radius }}
            onClick={() => navigate("about")}
          >
            <FileText size={16} aria-hidden="true" />
            How storage works
          </Button>

          <Separator className="my-5" />

          <h3 className="mb-2"><Label2>Remove</Label2></h3>
          <Button
            variant="secondary"
            className="nt-focus h-11 w-full gap-2"
            style={{ border: "2px solid " + accent, borderRadius: brand.radius, color: accent, backgroundColor: brand.backgroundColor, opacity: loading ? 0.45 : 1 }}
            disabled={loading}
            onClick={() => setConfirming(true)}
          >
            <Trash size={16} aria-hidden="true" />
            Delete this note
          </Button>
          <p className="mt-2 text-xs leading-5" style={{ color: muted }}>Asks once, then deletes. No recycle bin.</p>
        </aside>
      </div>
    </div>
  );
}
