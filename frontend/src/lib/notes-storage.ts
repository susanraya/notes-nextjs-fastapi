// Storage layer for notes (US-010, AC-019): notes are written to and read
// from the browser's local storage, so they are still present when the
// browser is closed and the app is reopened on the same device and browser.
// This module owns the raw local storage keys; frontend/src/lib/notes.ts
// builds the note CRUD behaviour on top of it.

export type Note = {
  id: string;
  text: string;
  createdAt: string;
  updatedAt: string;
};

const NOTES_KEY = "notes";
const SELECTED_KEY = "selected-note-id";

// AC-010: when a note's first line is empty or blank, this placeholder is
// shown instead of an empty title.
export const UNTITLED_TITLE = "Untitled";

/**
 * Derives a note's title from the first line of its text (AC-009), or the
 * "Untitled" placeholder when that first line is empty or made of only
 * whitespace (AC-010).
 */
export function titleOf(text: string): string {
  const firstLine = text.split("\n")[0]?.trim() ?? "";
  return firstLine || UNTITLED_TITLE;
}

function hasStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

/**
 * Loads every note persisted in local storage (AC-019). Returns an empty
 * list when nothing has been saved yet, storage holds something unreadable,
 * or storage is unavailable.
 */
export function loadNotes(): Note[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(NOTES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Note[]) : [];
  } catch {
    return [];
  }
}

/**
 * Persists the given notes to local storage (AC-019), replacing whatever
 * was saved before, so they are still present the next time the app is
 * opened in this browser.
 */
export function persistNotes(notes: Note[]): void {
  if (!hasStorage()) return;
  window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

/**
 * Persists which note id was selected from the list, so it survives a
 * reload of the app in this browser.
 */
export function persistSelectedNoteId(id: string): void {
  if (!hasStorage()) return;
  window.localStorage.setItem(SELECTED_KEY, id);
}

/**
 * Loads the id of the previously selected note, if any is still persisted.
 */
export function loadSelectedNoteId(): string | null {
  if (!hasStorage()) return null;
  return window.localStorage.getItem(SELECTED_KEY);
}

/**
 * Clears the persisted selection so it is not restored on the next reload.
 */
export function clearSelectedNoteId(): void {
  if (!hasStorage()) return;
  window.localStorage.removeItem(SELECTED_KEY);
}
