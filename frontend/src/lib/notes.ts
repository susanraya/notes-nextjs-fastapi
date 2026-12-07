// Plain-text notes are stored in the browser only: this story has no backend
// endpoint for them (see the story's endpoints list). AC-001 requires the
// saved note to contain exactly the text that was typed, so the text is kept
// as-is -- never trimmed or rewritten -- and AC-003 requires that a note with
// no typed text is never persisted.

export type Note = {
  id: string;
  text: string;
  createdAt: string;
  updatedAt: string;
};

const STORAGE_KEY = "notes";

function hasStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readAll(): Note[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Note[]) : [];
  } catch {
    return [];
  }
}

function writeAll(notes: Note[]): void {
  if (!hasStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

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
  return [...readAll()].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

/**
 * Saves a new note containing exactly `text`, unless `text` has no typed
 * content (AC-003), in which case nothing is persisted and null is returned.
 */
export function saveNote(text: string): Note | null {
  if (!text.trim()) return null;
  const now = new Date().toISOString();
  const note: Note = { id: newId(), text, createdAt: now, updatedAt: now };
  const notes = readAll();
  notes.push(note);
  writeAll(notes);
  return note;
}
