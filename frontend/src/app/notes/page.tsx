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

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Select, Switch } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Search, Filter } = Icons;

const SCREEN = "Notes";
const TODAY = "2026-12-07";
const WEEK_START = "2026-11-30";
const mix = (colour, percent) => `color-mix(in srgb, ${colour} ${percent}%, transparent)`;

const NOTES = [
  {
    id: "n-01",
    text: "Flat 3B boiler service code\nModel Nefit Trendline HRC 24\nService code 9C7, the engineer said reset the filling loop first\nNext check due in March",
    editedAt: "2026-12-07 15:42",
    edited: "Dec 07, 15:42",
  },
  {
    id: "n-02",
    text: "Sourdough starter, feeding notes\nFeed 1:2:2 at 21C, doubles in about 5 hours\nFriday night feed for a Saturday bake",
    editedAt: "2026-12-07 11:06",
    edited: "Dec 07, 11:06",
  },
  {
    id: "n-03",
    text: "Questions for Dr. Alvear, 14 Dec\nIs the iron dose still 65 mg\nCan I stop the evening tablet before travelling\nAsk for a copy of the blood test",
    editedAt: "2026-12-06 20:18",
    edited: "Dec 06, 20:18",
  },
  {
    id: "n-04",
    text: "\n\nMeter reading 41920 on Sunday morning\nPrevious reading 41655",
    editedAt: "2026-12-06 09:31",
    edited: "Dec 06, 09:31",
  },
  {
    id: "n-05",
    text: "Bike service quote, Hollandia Cycles\nNew chain and cassette, 84 euro\nBrake bleed, 32 euro\nThey keep the bike for two days",
    editedAt: "2026-12-05 16:55",
    edited: "Dec 05, 16:55",
  },
  {
    id: "n-06",
    text: "Train, Utrecht to Arnhem on Saturday\n08:42 direct, back at 18:14\nBuy the off peak return at the machine",
    editedAt: "2026-12-03 07:20",
    edited: "Dec 03, 07:20",
  },
  {
    id: "n-07",
    text: "December gift list\nIlse: the ceramics class voucher\nBram: climbing chalk and a new belay plate\nDad: coffee from De Rode Zeeuw",
    editedAt: "2026-12-01 21:47",
    edited: "Dec 01, 21:47",
  },
  {
    id: "n-08",
    text: "Books to look for at Oudemanhuispoort\nStoner, John Williams\nDe avonden, an early print if it is cheap\nAnything by Kapuscinski",
    editedAt: "2026-11-28 13:09",
    edited: "Nov 28, 13:09",
  },
  {
    id: "n-09",
    text: "Packing list for Rotterdam\nCharger, ID card, the folder of receipts\nUmbrella, it rains all weekend",
    editedAt: "2026-11-24 18:03",
    edited: "Nov 24, 18:03",
  },
];
const VIEWS = ["All", "Today", "Last 7 days", "Earlier"];

const titleOf = (text) => text.split("\n")[0].trim();
const previewOf = (text) => {
  const rest = text.split("\n").slice(1).find((line) => line.trim());
  return rest ? rest.trim() : "";
};
const linesOf = (text) => text.split("\n").filter((line) => line.trim()).length;
const wordsOf = (text) => (text.trim() ? text.trim().split(/\s+/).length : 0);

export default function Screen() {
  const navigate = useNavigate();
  const [view, setView] = React.useState("All");
  const [query, setQuery] = React.useState("");
  const [picked, setPicked] = React.useState([]);
  const [notes, setNotes] = React.useState(NOTES);
  const [confirming, setConfirming] = React.useState(false);
  const [deleted, setDeleted] = React.useState(0);
  const rule = `2px solid ${brand.primaryColor}`;
  const hair = `1px solid ${mix(brand.primaryColor, 16)}`;

  React.useEffect(() => {
    if (!confirming) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setConfirming(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [confirming]);

  const inView = (n) => {
    if (view === "Today") return n.editedAt.slice(0, 10) === TODAY;
    if (view === "Last 7 days") return n.editedAt.slice(0, 10) >= WEEK_START;
    if (view === "Earlier") return n.editedAt.slice(0, 10) < WEEK_START;
    return true;
  };
  const rows = notes
    .filter((n) => inView(n) && n.text.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (a.editedAt < b.editedAt ? 1 : -1));

  const toggle = (id) => {
    setDeleted(0);
    setConfirming(false);
    setPicked(picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id]);
  };
  const removePicked = () => {
    setNotes(notes.filter((n) => !picked.includes(n.id)));
    setDeleted(picked.length);
    setPicked([]);
    setConfirming(false);
  };

  const emptyMessage = notes.length === 0
    ? "No notes left on this device. Start one and its first line becomes the title."
    : query.trim()
      ? `No note text contains "${query.trim()}". Clear the search to see all ${notes.length}.`
      : "No notes were edited in this window. Switch to All to see every note.";

  let countText = `${rows.length} ${rows.length === 1 ? "note" : "notes"}`;
  if (deleted) countText = `${deleted} ${deleted === 1 ? "note" : "notes"} deleted from this device`;
  if (picked.length) countText = `${picked.length} selected`;
  if (confirming) countText = `Delete ${picked.length} ${picked.length === 1 ? "note" : "notes"}? This cannot be undone.`;

  return (
    <div className="bg-white" style={{ color: brand.primaryColor, fontFamily: brand.fontBody }}>
      <div className="flex items-end justify-between pb-4" style={{ borderBottom: rule }}>
        <div>
          <button
            type="button"
            onClick={() => navigate("about")}
            className="text-[11px] font-bold uppercase tracking-[0.18em] hover:underline"
            style={{ color: brand.neutralColor }}
          >
            This device only<span className="sr-only">. Open About and storage</span>
          </button>
          <h1 className="mt-1 text-3xl font-bold tracking-tight" style={{ fontFamily: brand.fontHeading }}>{SCREEN}</h1>
        </div>
        <button type="button" onClick={() => navigate("note")} className="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] text-white" style={{ backgroundColor: brand.primaryColor, borderRadius: brand.radius }}>+ New note</button>
      </div>

      <div className="flex flex-wrap items-center gap-4 py-4">
        <div role="group" aria-label="Filter by when the note was last edited" className="flex" style={{ border: rule, borderRadius: brand.radius }}>
          {VIEWS.map((v, i) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em]" style={{ borderLeft: i ? rule : "none", backgroundColor: view === v ? brand.primaryColor : "#fff", color: view === v ? "#fff" : brand.primaryColor }}>
              {v}
            </button>
          ))}
        </div>
        <label htmlFor="corp-search" className="sr-only">Search note text</label>
        <input id="corp-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search every word in your notes" className="h-9 w-72 bg-white px-3 text-sm" style={{ border: rule, borderRadius: brand.radius }} />
        <p className="ml-auto text-xs font-semibold tabular-nums" aria-live="polite">{countText}</p>
        {confirming ? (
          <button type="button" onClick={() => setConfirming(false)} className="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em]" style={{ border: rule, borderRadius: brand.radius }}>Keep notes</button>
        ) : null}
        <button
          type="button"
          disabled={!picked.length}
          onClick={() => (confirming ? removePicked() : setConfirming(true))}
          className="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] disabled:opacity-30"
          style={{
            border: confirming ? `2px solid ${brand.accentColor}` : rule,
            borderRadius: brand.radius,
            color: confirming ? brand.accentColor : brand.primaryColor,
          }}
        >
          {confirming ? "Yes, delete" : "Delete"}
        </button>
      </div>

      <table className="w-full text-[13px]" style={{ borderTop: rule }}>
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-[0.14em]" style={{ borderBottom: rule, color: brand.neutralColor }}>
            <th scope="col" className="w-8 py-2"><span className="sr-only">Select</span></th>
            <th scope="col" className="py-2 font-bold">Title, from the first line</th>
            <th scope="col" className="py-2 font-bold">Next line</th>
            <th scope="col" className="py-2 font-bold">Lines</th>
            <th scope="col" className="py-2 font-bold">Words</th>
            <th scope="col" className="py-2 text-right font-bold">Last edited</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((n) => {
            const title = titleOf(n.text);
            const preview = previewOf(n.text);
            return (
              <tr key={n.id} className="hover:bg-black/[0.03]" style={{ borderBottom: hair, backgroundColor: picked.includes(n.id) ? mix(brand.primaryColor, 6) : undefined }}>
                <td className="py-2"><input type="checkbox" aria-label={`Select ${title || "Untitled note"}`} checked={picked.includes(n.id)} onChange={() => toggle(n.id)} style={{ accentColor: brand.primaryColor }} /></td>
                <td className="py-2 font-semibold">
                  <button type="button" onClick={() => navigate("note")} className="text-left hover:underline" style={{ color: title ? undefined : brand.accentColor }}>
                    {title || "Untitled note"}
                  </button>
                </td>
                <td className="py-2" style={{ color: preview ? undefined : brand.neutralColor }}>{preview || "Single line note"}</td>
                <td className="py-2 tabular-nums">{linesOf(n.text)}</td>
                <td className="py-2 tabular-nums">{wordsOf(n.text)}</td>
                <td className="py-2 text-right font-semibold tabular-nums">{n.edited}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {rows.length === 0 ? <p className="py-10 text-center text-sm font-semibold" style={{ borderBottom: hair }}>{emptyMessage}</p> : null}
      <div className="flex items-center justify-between pt-3 text-xs font-semibold tabular-nums">
        <span>Page 1 of 1</span>
        <span className="flex gap-2">
          <button type="button" disabled className="h-8 px-3 font-bold uppercase disabled:opacity-30" style={{ border: rule, borderRadius: brand.radius }} aria-label="Previous page">Prev</button>
          <button type="button" disabled className="h-8 px-3 font-bold uppercase disabled:opacity-30" style={{ border: rule, borderRadius: brand.radius }} aria-label="Next page">Next</button>
        </span>
      </div>
    </div>
  );
}
