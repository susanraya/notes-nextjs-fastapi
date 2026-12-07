"use client";
// Generated screens hold state and handle events, which a server component
// cannot do. Next.js renders on the server unless a module says otherwise.

import React from "react";

import * as UI from "@/lib/ui";
import { useNavigate } from "@/lib/navigate";
import {
  clearSelectedNote,
  deleteNote,
  getSelectedNote,
  saveNote,
  titleOf,
  updateNote,
} from "@/lib/notes";
import type { Note } from "@/lib/notes-storage";

const { Button, Textarea, Label } = UI;

export default function Screen() {
  const navigate = useNavigate();
  const [text, setText] = React.useState("");
  const [selected, setSelected] = React.useState<Note | null>(null);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editText, setEditText] = React.useState("");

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

  // AC-005: editing a note's text and saving the change persists it, so the
  // note shows the updated text the next time it is viewed.
  const startEdit = () => {
    setEditText(selected?.text ?? "");
    setIsEditing(true);
  };

  const saveEdit = () => {
    if (!selected) return;
    // AC-006: saving the edit bumps the note's recency (see
    // frontend/src/lib/notes.ts updateNote), so it sorts as the most
    // recently edited note on the notes list.
    const updated = updateNote(selected.id, editText);
    if (updated) {
      setSelected(updated);
    }
    setIsEditing(false);
  };

  // AC-007: deleting the note removes it from storage, so it is no longer
  // shown in the list and is no longer retrievable within the app.
  // AC-008: that removal is permanent, so the note does not reappear on
  // reopen.
  const remove = () => {
    if (!selected) return;
    deleteNote(selected.id);
    navigate("notes");
  };

  // AC-021/NFR-005: the column is capped on a wide (desktop) screen and
  // fills the viewport with narrower side padding on a small (mobile) one,
  // so the note stays readable and its controls stay reachable at either
  // width.
  if (selected) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
        <Button type="button" variant="ghost" data-testid="back-to-notes-btn" onClick={leave}>
          Back to notes
        </Button>

        {/* AC-009/AC-010: the note's title is derived from its first line
            of text, or the "Untitled" placeholder when that line is empty
            or blank. */}
        <h1
          className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl"
          data-testid="note-title"
        >
          {titleOf(isEditing ? editText : selected.text)}
        </h1>

        {isEditing ? (
          <div className="mt-4">
            <Label htmlFor="note-edit-text">Note text</Label>
            <Textarea
              id="note-edit-text"
              data-testid="note-edit-text"
              className="mt-2 min-h-[16rem]"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />
            <Button type="button" className="mt-4" data-testid="save-note-btn" onClick={saveEdit}>
              Save
            </Button>
          </div>
        ) : (
          <>
            <p data-testid="note-content" className="mt-4 whitespace-pre-wrap">
              {selected.text}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button" data-testid="edit-note-btn" onClick={startEdit}>
                Edit
              </Button>
              <Button type="button" variant="ghost" data-testid="delete-note-btn" onClick={remove}>
                Delete
              </Button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <Button type="button" variant="ghost" data-testid="back-to-notes-btn" onClick={leave}>
        Back to notes
      </Button>

      <h1 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">New note</h1>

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
