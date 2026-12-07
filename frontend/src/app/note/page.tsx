"use client";
// Generated screens hold state and handle events, which a server component
// cannot do. Next.js renders on the server unless a module says otherwise.

import React from "react";

import * as UI from "@/lib/ui";
import { useNavigate } from "@/lib/navigate";
import { saveNote } from "@/lib/notes";

const { Button, Textarea, Label } = UI;

export default function Screen() {
  const navigate = useNavigate();
  const [text, setText] = React.useState("");

  // AC-001: typed plain text is saved when the note is left.
  // AC-003: no text typed means nothing is persisted.
  // AC-002: this is the only input offered -- a plain textarea, with no
  // formatting, image or attachment controls anywhere on the screen.
  const leave = () => {
    saveNote(text);
    navigate("notes");
  };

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
