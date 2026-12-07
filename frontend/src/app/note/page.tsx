"use client";
// Generated screens hold state and handle events, which a server component
// cannot do. Next.js renders on the server unless a module says otherwise.

import React from "react";

import * as UI from "@/lib/ui";
import { useNavigate } from "@/lib/navigate";
import { clearSelectedNote, getSelectedNote, saveNote, type Note } from "@/lib/notes";

const { Button, Textarea, Label } = UI;

export default function Screen() {
  const navigate = useNavigate();
  const [text, setText] = React.useState("");
  const [selected, setSelected] = React.useState<Note | null>(null);

  // AC-004: a note selected from the list is remembered (see
  // frontend/src/lib/notes.ts) so this screen can show its full plain-text
  // content instead of the new-note form.
  React.useEffect(() => {
    setSelected(getSelectedNote());
  }, []);

  // AC-001: typed plain text is saved when the note is left.
  // AC-003: no text typed means nothing is persisted.
  // AC-002: this is the only input offered -- a plain textarea, with no
  // formatting, image or attachment controls anywhere on the screen.
  const leave = () => {
    if (!selected) {
      saveNote(text);
    }
    clearSelectedNote();
    navigate("notes");
  };

  if (selected) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <Button type="button" variant="ghost" data-testid="back-to-notes-btn" onClick={leave}>
          Back to notes
        </Button>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Note</h1>

        <p data-testid="note-content" className="mt-4 whitespace-pre-wrap">
          {selected.text}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Button type="button" variant="ghost" data-testid="back-to-notes-btn" onClick={leave}>
        Back to notes
      </Button>

      <h1 className="mt-4 text-2xl font-semibold tracking-tight">New note</h1>

      <div className="mt-4">
        <Label htmlFor="note-text">Note text</Label>
        <Textarea
          id="note-text"
          data-testid="note-text"
          className="mt-2 min-h-[16rem]"
          value={text}
          placeholder="Type your note"
          onChange={(e) => setText(e.target.value)}
        />
      </div>
    </div>
  );
}
