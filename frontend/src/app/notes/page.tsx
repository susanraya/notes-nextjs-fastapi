"use client";
// Generated screens hold state and handle events, which a server component
// cannot do. Next.js renders on the server unless a module says otherwise.

import React from "react";

import * as UI from "@/lib/ui";
import { useNavigate } from "@/lib/navigate";
import { deleteNote, filterNotes, listNotes, selectNote, titleOf } from "@/lib/notes";
import type { Note } from "@/lib/notes-storage";

const { Button, Empty, Input } = UI;

export default function Screen() {
  const navigate = useNavigate();
  const [notes, setNotes] = React.useState<Note[]>([]);
  const [search, setSearch] = React.useState("");

  // Notes are stored in this browser only (see frontend/src/lib/notes.ts);
  // read them fresh whenever this screen mounts so a note saved on the Note
  // screen (AC-001) shows up here.
  React.useEffect(() => {
    setNotes(listNotes());
  }, []);

  // AC-013/AC-014/NFR-006: the list narrows in real time as the keyword
  // changes, and clearing the field shows the full flat list again.
  const shown = filterNotes(notes, search);

  return (
    // AC-021/NFR-005: the column is capped on a wide (desktop) screen and
    // fills the viewport with narrower side padding on a small (mobile) one,
    // so the list stays readable and usable at either width.
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Notes</h1>
        <Button
          type="button"
          className="w-full sm:w-auto"
          data-testid="new-note-btn"
          onClick={() => navigate("note")}
        >
          New note
        </Button>
      </div>

      <div className="mt-4">
        <Input
          type="search"
          aria-label="Search notes"
          placeholder="Search notes"
          data-testid="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mt-6" data-testid="notes-list">
        {notes.length === 0 ? (
          <Empty title="No notes yet" description="Create your first note to see it here." />
        ) : shown.length === 0 ? (
          <div data-testid="no-results">
            <Empty title="No matching notes" description="Try a different keyword." />
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {shown.map((note) => (
              <li
                key={note.id}
                data-testid="note-item"
                className="flex items-center justify-between gap-2 py-3 sm:gap-4"
              >
                <button
                  type="button"
                  className="w-full text-left font-medium"
                  onClick={() => {
                    // AC-004: selecting a note from the list shows its full
                    // plain-text content on the Note screen.
                    selectNote(note.id);
                    navigate("note");
                  }}
                >
                  {titleOf(note.text)}
                </button>
                <Button
                  type="button"
                  variant="ghost"
                  data-testid="delete-note-btn"
                  onClick={() => {
                    // AC-007/AC-008: deleting the note removes it from
                    // storage, so it is gone from this list and stays gone
                    // across an app reopen.
                    deleteNote(note.id);
                    setNotes(listNotes());
                  }}
                >
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
