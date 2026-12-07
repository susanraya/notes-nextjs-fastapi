// Plain-text notes are stored in the browser only: this story has no backend
// endpoint for them (see the story's endpoints list). AC-001 requires the
// saved note to contain exactly the text that was typed, so the text is kept
// as-is -- never trimmed or rewritten -- and AC-003 requires that a note with
// no typed text is never persisted. The actual reading from and writing to
// the browser's local storage lives in frontend/src/lib/notes-storage.ts
// (AC-019: notes persist across closing and reopening the browser).

import {
  clearSelectedNoteId,
  loadNotes,
  loadSelectedNoteId,
  persistNotes,
  persistSelectedNoteId,
  titleOf,
  UNTITLED_TITLE,
  type Note,
} from "./notes-storage";

export type { Note };

// AC-009/AC-010: re-exported so screens derive a note's title from its first
// line of text (or the "Untitled" placeholder) without duplicating the rule.
export { titleOf, UNTITLED_TITLE };

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Lists every saved note, most recently updated first.
 */
export function listNotes(): Note[] {
  return [...loadNotes()].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

/**
 * Narrows `notes` to those whose text contains `keyword` (AC-013), matching
 * case-insensitively. An empty or whitespace-only `keyword` returns the full
 * list unchanged (AC-014).
 */
export function filterNotes(notes: Note[], keyword: string): Note[] {
  const needle = keyword.trim().toLowerCase();
  if (!needle) return notes;
  return notes.filter((note) => note.text.toLowerCase().includes(needle));
}

/**
 * Saves a new note containing exactly `text`, unless `text` has no typed
 * content (AC-003), in which case nothing is persisted and null is returned.
 */
export function saveNote(text: string): Note | null {
  if (!text.trim()) return null;
  const now = new Date().toISOString();
  const note: Note = { id: newId(), text, createdAt: now, updatedAt: now };
  const notes = loadNotes();
  notes.push(note);
  persistNotes(notes);
  return note;
}

/**
 * Finds a saved note by id.
 */
export function getNote(id: string): Note | undefined {
  return loadNotes().find((note) => note.id === id);
}

/**
 * Updates a saved note's text (AC-005) and bumps its `updatedAt` so it is
 * treated as the most recently edited note for ordering purposes (AC-006,
 * see `listNotes`, which sorts by `updatedAt` descending). Returns the
 * updated note, or null when no note with that id is saved.
 */
export function updateNote(id: string, text: string): Note | null {
  const notes = loadNotes();
  const index = notes.findIndex((note) => note.id === id);
  if (index === -1) return null;
  const updated: Note = { ...notes[index], text, updatedAt: new Date().toISOString() };
  notes[index] = updated;
  persistNotes(notes);
  return updated;
}

/**
 * Deletes a saved note so it is no longer shown in the list and is no longer
 * retrievable within the app (AC-007), and stays removed across app reopen
 * since it is removed from the underlying storage (AC-008). Also clears the
 * remembered selection when the deleted note was the selected one, so the
 * Note screen does not try to show a note that no longer exists.
 */
export function deleteNote(id: string): void {
  const notes = loadNotes().filter((note) => note.id !== id);
  persistNotes(notes);
  if (loadSelectedNoteId() === id) {
    clearSelectedNoteId();
  }
}

/**
 * Remembers which note was selected from the list (AC-004), so the Note
 * screen knows to show that note's full text instead of the new-note form.
 */
export function selectNote(id: string): void {
  persistSelectedNoteId(id);
}

/**
 * Reads back the note selected with `selectNote`, if any, and if it still
 * exists.
 */
export function getSelectedNote(): Note | null {
  const id = loadSelectedNoteId();
  if (!id) return null;
  return getNote(id) ?? null;
}

/**
 * Clears the remembered selection, so the Note screen goes back to offering
 * the new-note form.
 */
export function clearSelectedNote(): void {
  clearSelectedNoteId();
}
