"use client";
// Generated screens hold state and handle events, which a server component
// cannot do. Next.js renders on the server unless a module says otherwise.

// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.

import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Label, Checkbox, Badge, Table, THead, TBody, TR, TH, TD, Separator, Tabs, Stat } =
  UI;

const { ArrowLeft, AlertCircle, CheckCircle } = Icons;

const READINGS = [
  {
    notes: 34,
    size: "182 KB",
    saved: "09:41",
    savedHint: "Today, 7 Dec 2026",
    measured: "measured 4 minutes ago",
  },
  {
    notes: 34,
    size: "183 KB",
    saved: "09:41",
    savedHint: "Today, 7 Dec 2026",
    measured: "measured just now",
  },
];

const TABS = [
  { key: "storage", label: "Storage" },
  { key: "privacy", label: "Privacy" },
  { key: "cost", label: "Cost" },
];

const FACTS = {
  storage: {
    intro:
      "Everything you write lives in this browser's own database on this device. Nothing is copied anywhere else, which is also why nothing can be restored.",
    head: "Where the text sits",
    rows: [
      {
        id: "s1",
        item: "Store",
        answer: "IndexedDB, database quorq-notes",
        detail: "Created the first time you opened the app on this browser.",
      },
      {
        id: "s2",
        item: "Backup or export",
        answer: "None",
        detail: "There is no copy to restore from and no download button, anywhere in the app.",
        flag: "No recovery",
      },
      {
        id: "s3",
        item: "Clearing site data",
        answer: "Deletes all 34 notes for good",
        detail:
          'Browser settings, a cleaner tool or "clear cookies and site data" all remove them.',
        flag: "No recovery",
      },
      {
        id: "s4",
        item: "Private window",
        answer: "Notes go when the window closes",
        detail: "The browser throws the database away at the end of a private session.",
      },
      {
        id: "s5",
        item: "Another browser on this device",
        answer: "Opens an empty list",
        detail: "Safari and Chrome each keep their own separate store.",
      },
      {
        id: "s6",
        item: "Offline use",
        answer: "Full read, write, search",
        detail: "The app keeps working with no connection because the notes are already here.",
      },
    ],
  },
  privacy: {
    intro:
      "There is no account and no lock screen. Your notes are private because they never leave this device, not because something is guarding them.",
    head: "How it is handled",
    rows: [
      {
        id: "p1",
        item: "Sign-in or account",
        answer: "None",
        detail: "The app opens straight to your notes list.",
      },
      {
        id: "p2",
        item: "PIN or passcode lock",
        answer: "Not offered",
        detail:
          "Anyone who can unlock this device can read these notes. Use the device lock for that.",
        flag: "Worth knowing",
      },
      {
        id: "p3",
        item: "Note text sent to a server",
        answer: "Never",
        detail: "Saving writes to this browser only. No request carries your text.",
      },
      {
        id: "p4",
        item: "Sync to other devices",
        answer: "Never",
        detail: "Your phone and your laptop keep separate, unconnected lists.",
      },
      {
        id: "p5",
        item: "Analytics on note content",
        answer: "None collected",
        detail: "No keywords, titles or counts are measured.",
      },
      {
        id: "p6",
        item: "Shared or sold data",
        answer: "Nothing to share",
        detail: "There is no server holding anything of yours.",
      },
    ],
  },
  cost: {
    intro:
      "The app is free to use. There is no plan to pick, nothing to upgrade and no card to enter.",
    head: "What it costs",
    rows: [
      { id: "c1", item: "Price", answer: "Free" },
      {
        id: "c2",
        item: "Subscription",
        answer: "None",
        detail: "No renewal, no trial, no expiry date on anything you write.",
      },
      {
        id: "c3",
        item: "Payment details",
        answer: "Never requested",
        detail: "No checkout screen exists in the app.",
      },
      {
        id: "c4",
        item: "Paywalled features",
        answer: "None",
        detail: "Create, read, edit, delete and search are all included.",
      },
      { id: "c5", item: "Adverts", answer: "None", detail: "Nothing is shown next to your notes." },
    ],
  },
};

export default function Screen() {
  const navigate = useNavigate();
  const [tab, setTab] = React.useState("storage");
  const [agreed, setAgreed] = React.useState(false);
  const [acknowledged, setAcknowledged] = React.useState(false);
  const [measuring, setMeasuring] = React.useState(false);
  const [reading, setReading] = React.useState(READINGS[0]);
  const [checkState, setCheckState] = React.useState("idle");
  const [runs, setRuns] = React.useState(0);

  React.useEffect(() => {
    if (!measuring) return;
    const t = setTimeout(() => {
      setReading(READINGS[1]);
      setMeasuring(false);
    }, 900);
    return () => clearTimeout(t);
  }, [measuring]);

  React.useEffect(() => {
    if (checkState !== "checking") return;
    const t = setTimeout(() => setCheckState(runs % 2 === 1 ? "online" : "offline"), 1000);
    return () => clearTimeout(t);
  }, [checkState, runs]);

  const ink = brand.primaryColor;
  const quiet = brand.neutralColor;
  const accent = brand.accentColor;
  const hair = "rgba(17,17,17,0.14)";
  const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  const facts = FACTS[tab];

  const runCheck = () => {
    setRuns((n) => n + 1);
    setCheckState("checking");
  };

  const stats = [
    { label: "Notes on this device", value: String(reading.notes), hint: "Flat list, no folders" },
    { label: "Space used", value: reading.size, hint: "Of roughly 50 MB allowed" },
    { label: "Last saved", value: reading.saved, hint: reading.savedHint },
    { label: "Backup copies", value: "0", hint: "None kept, by design" },
  ];

  return (
    <div
      className="min-h-full"
      style={{ backgroundColor: brand.backgroundColor, color: ink, fontFamily: brand.fontBody }}
    >
      <style>{`
        @keyframes qnRise { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }
        @keyframes qnFade { from { opacity: 0.35; } to { opacity: 1; } }
        .qn-rise { animation: qnRise 180ms ease-out both; }
        .qn-skel { animation: qnFade 1.1s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .qn-rise, .qn-skel { animation: none; } }
      `}</style>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <header>
          <h1
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ fontFamily: brand.fontHeading }}
          >
            About &amp; storage
          </h1>
          <p className="mt-3 max-w-[66ch] text-[15px] leading-relaxed" style={{ color: quiet }}>
            Quorq Notes keeps your writing in this browser and nowhere else. No account, no
            passcode, no charge. Here is exactly what that means for the 34 notes you have here.
          </p>
        </header>

        {/* Storage figures */}
        <section className="mt-8" aria-labelledby="figures-h">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="figures-h"
              className="text-lg font-semibold tracking-tight"
              style={{ fontFamily: brand.fontHeading }}
            >
              This device
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-[13px]" style={{ color: quiet }}>
                {measuring ? "Reading the local store" : reading.measured}
              </span>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setMeasuring(true)}
                disabled={measuring}
                className={`min-h-[36px] rounded-none border-2 px-3 text-[13px] font-semibold ${focus}`}
                style={{
                  borderColor: ink,
                  backgroundColor: "transparent",
                  color: measuring ? quiet : ink,
                  outlineColor: accent,
                }}
              >
                {measuring ? "Measuring" : "Measure again"}
              </Button>
            </div>
          </div>

          <div
            className="mt-3 grid grid-cols-2 border-2 sm:grid-cols-4"
            style={{ borderColor: ink, fontVariantNumeric: "tabular-nums" }}
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="p-4"
                style={{
                  borderLeft: i % 2 === 0 ? "none" : `1px solid ${hair}`,
                  borderTop: i > 1 ? `1px solid ${hair}` : "none",
                }}
              >
                {measuring ? (
                  <div>
                    <div
                      className="text-[11px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: quiet }}
                    >
                      {s.label}
                    </div>
                    <div
                      className="qn-skel mt-2 h-6 w-20"
                      style={{ backgroundColor: "rgba(17,17,17,0.12)" }}
                    />
                    <div
                      className="qn-skel mt-2 h-3 w-28"
                      style={{ backgroundColor: "rgba(17,17,17,0.08)" }}
                    />
                  </div>
                ) : (
                  <Stat
                    label={s.label}
                    value={s.value}
                    hint={s.hint}
                    className="[font-variant-numeric:tabular-nums]"
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Focal point: the trade-off */}
        <section
          className="mt-10 flex border-2"
          style={{ borderColor: ink }}
          aria-labelledby="risk-h"
        >
          <div aria-hidden="true" className="w-1.5 shrink-0" style={{ backgroundColor: accent }} />
          <div className="p-5 sm:p-7">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: accent }}
            >
              Accepted trade-off
            </p>
            <h2
              id="risk-h"
              className="mt-2 max-w-[22ch] text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
              style={{ fontFamily: brand.fontHeading }}
            >
              Clear this browser&apos;s data and every note goes with it.
            </h2>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed" style={{ color: quiet }}>
              There is no backup, no export file and no copy on a server, so there is nothing to
              recover from. If a note matters beyond this browser, paste it somewhere else as well.
            </p>

            {acknowledged ? (
              <div className="qn-rise mt-5 border-2 p-4" style={{ borderColor: ink }}>
                <div className="flex items-start gap-3">
                  <CheckCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[15px] font-semibold">
                      Understood, noted on 7 December 2026
                    </p>
                    <p className="mt-1 text-[14px] leading-relaxed" style={{ color: quiet }}>
                      Saved on this device only, like your notes. You can read this page again any
                      time.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button
                    type="button"
                    onClick={() => navigate("notes")}
                    className={`min-h-[44px] rounded-none px-4 text-[14px] font-semibold ${focus}`}
                    style={{ backgroundColor: ink, color: "#ffffff", outlineColor: accent }}
                  >
                    Back to my notes
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setAcknowledged(false);
                      setAgreed(false);
                    }}
                    className={`min-h-[44px] rounded-none px-4 text-[14px] font-semibold underline underline-offset-4 ${focus}`}
                    style={{ color: ink, backgroundColor: "transparent", outlineColor: accent }}
                  >
                    Undo my answer
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="ack-risk"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className={`mt-0.5 h-5 w-5 shrink-0 rounded-none ${focus}`}
                    style={{ accentColor: ink, outlineColor: accent }}
                  />
                  <Label htmlFor="ack-risk" className="max-w-[58ch] text-[15px] leading-relaxed">
                    I understand my notes are kept only in this browser and cannot be recovered once
                    its data is cleared.
                  </Label>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <Button
                    type="button"
                    disabled={!agreed}
                    onClick={() => setAcknowledged(true)}
                    className={`min-h-[44px] rounded-none px-5 text-[14px] font-semibold ${focus}`}
                    style={{
                      backgroundColor: agreed ? ink : "transparent",
                      color: agreed ? "#ffffff" : quiet,
                      border: `2px solid ${agreed ? ink : hair}`,
                      cursor: agreed ? "pointer" : "not-allowed",
                      outlineColor: accent,
                      transition:
                        "background-color 140ms ease, color 140ms ease, border-color 140ms ease",
                    }}
                  >
                    Confirm I understand
                  </Button>
                  {!agreed ? (
                    <p className="text-[13px]" style={{ color: quiet }}>
                      Tick the box first. Nothing changes in your notes either way.
                    </p>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Facts */}
        <section className="mt-10" aria-labelledby="facts-h">
          <h2
            id="facts-h"
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: brand.fontHeading }}
          >
            The details
          </h2>
          <div className="mt-3">
            <Tabs tabs={TABS} active={tab} onChange={setTab} />
          </div>

          <div key={tab} className="qn-rise mt-4">
            <p className="max-w-[66ch] text-[14px] leading-relaxed" style={{ color: quiet }}>
              {facts.intro}
            </p>

            <div className="mt-4 border-2" style={{ borderColor: ink }}>
              <Table className="w-full text-left">
                <THead>
                  <TR style={{ borderBottom: `2px solid ${ink}` }}>
                    <TH
                      scope="col"
                      className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]"
                      style={{ width: "38%" }}
                    >
                      Item
                    </TH>
                    <TH
                      scope="col"
                      className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]"
                    >
                      {facts.head}
                    </TH>
                  </TR>
                </THead>
                <TBody>
                  {facts.rows.map((r, i) => (
                    <TR key={r.id} style={{ borderTop: i === 0 ? "none" : `1px solid ${hair}` }}>
                      <TH
                        scope="row"
                        className="px-4 py-3 align-top text-[14px] font-medium"
                        style={{ color: r.flag ? accent : ink }}
                      >
                        {r.item}
                      </TH>
                      <TD className="px-4 py-3 align-top">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[14px] font-semibold">{r.answer}</span>
                          {r.flag ? (
                            <Badge
                              className="rounded-none px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
                              style={{ backgroundColor: accent, color: "#ffffff", border: "none" }}
                            >
                              {r.flag}
                            </Badge>
                          ) : null}
                        </div>
                        {r.detail ? (
                          <p
                            className="mt-1 max-w-[56ch] text-[13px] leading-relaxed"
                            style={{ color: quiet }}
                          >
                            {r.detail}
                          </p>
                        ) : null}
                      </TD>
                    </TR>
                  ))}
                </TBody>
              </Table>
            </div>
          </div>
        </section>

        {/* The one network call */}
        <section
          className="mt-10 border-2 p-5"
          style={{ borderColor: ink }}
          aria-labelledby="check-h"
        >
          <h2
            id="check-h"
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: brand.fontHeading }}
          >
            The only request this app makes
          </h2>
          <p className="mt-2 max-w-[66ch] text-[14px] leading-relaxed" style={{ color: quiet }}>
            A health check asks whether the app files are reachable so the offline copy can refresh
            itself. It carries no note text, no title and no count. Run it yourself if you want to
            see it.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Button
              type="button"
              variant="secondary"
              onClick={runCheck}
              disabled={checkState === "checking"}
              className={`min-h-[44px] rounded-none border-2 px-4 text-[14px] font-semibold ${focus}`}
              style={{
                borderColor: ink,
                backgroundColor: "transparent",
                color: checkState === "checking" ? quiet : ink,
                outlineColor: accent,
              }}
            >
              {checkState === "checking"
                ? "Checking"
                : checkState === "idle"
                  ? "Run the check"
                  : "Run it again"}
            </Button>

            <div
              className="min-h-[24px] text-[14px]"
              role="status"
              aria-live="polite"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {checkState === "idle" ? (
                <span style={{ color: quiet }}>Not run in this session.</span>
              ) : checkState === "checking" ? (
                <span
                  className="qn-skel inline-block h-3 w-44"
                  style={{ backgroundColor: "rgba(17,17,17,0.12)" }}
                />
              ) : checkState === "online" ? (
                <span className="qn-rise inline-flex items-center gap-2">
                  <CheckCircle size={16} aria-hidden="true" />
                  App files reachable. Checked at 09:52.
                </span>
              ) : (
                <span className="qn-rise inline-flex items-start gap-2" style={{ color: accent }}>
                  <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                  <span>
                    No connection, so the check could not finish. Your notes are untouched and still
                    open for editing.
                  </span>
                </span>
              )}
            </div>
          </div>
        </section>

        <div className="mt-10" style={{ borderTop: `1px solid ${hair}` }}>
          <Separator className="sr-only" />
          <div className="flex flex-wrap items-center justify-between gap-4 pt-5">
            <p className="text-[13px]" style={{ color: quiet }}>
              Quorq Notes, version for this browser. Nothing here is billed, ever.
            </p>
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate("notes")}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-none px-3 text-[14px] font-semibold ${focus}`}
              style={{ color: ink, backgroundColor: "transparent", outlineColor: accent }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to my notes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
