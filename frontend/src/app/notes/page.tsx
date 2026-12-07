"use client";
// Generated screens hold state and handle events, which a server component
// cannot do. Next.js renders on the server unless a module says otherwise.

import React from "react";

import * as UI from "@/lib/ui";
import { useNavigate } from "@/lib/navigate";
import { deleteNote, listNotes, selectNote } from "@/lib/notes";
import type { Note } from "@/lib/notes-storage";

const { Button, Empty } = UI;

function titleOf(text: string): string {
  return text.split("\n")[0].trim() || "Untitled note";
}

export default function Screen() {
  const navigate = useNavigate();
  const [notes, setNotes] = React.useState<Note[]>([]);

  // Notes are stored in this browser only (see frontend/src/lib/notes.ts);
  // read them fresh whenever this screen mounts so a note saved on the Note
  // screen (AC-001) shows up here.
  React.useEffect(() => {
    setNotes(listNotes());
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Notes</h1>
        <Button type="button" data-testid="new-note-btn" onClick={() => navigate("note")}>
          New note
        </Button>
      </div>

      <div className="mt-6" data-testid="notes-list">
        {notes.length === 0 ? (
          <Empty title="No notes yet" description="Create your first note to see it here." />
        ) : (
          <ul className="divide-y divide-slate-200">
            {notes.map((note) => (
              <li
                key={note.id}
                data-testid="note-item"
                className="flex items-center justify-between gap-4 py-3"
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
