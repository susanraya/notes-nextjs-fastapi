import { beforeEach, describe, expect, it } from "vitest";

import {
  clearSelectedNoteId,
  loadNotes,
  loadSelectedNoteId,
  persistNotes,
  persistSelectedNoteId,
  titleOf,
  type Note,
} from "./notes-storage";

describe("notes-storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("[AC-019] reports no notes before anything has been saved", () => {
    expect(loadNotes()).toEqual([]);
  });

  it("[AC-019] still has a saved note after it is read back, as on reopening the app", () => {
    const note: Note = {
      id: crypto.randomUUID(),
      text: "Buy milk",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };

    persistNotes([note]);

    // Nothing but local storage survives closing the browser: read the
    // notes back fresh, the way the app does on reopen.
    const reloaded = loadNotes();

    expect(reloaded).toHaveLength(1);
    expect(reloaded[0]).toEqual(note);
  });

  it("[AC-019] keeps several saved notes present across repeated reads", () => {
    const first: Note = {
      id: crypto.randomUUID(),
      text: "First note",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
    const second: Note = {
      id: crypto.randomUUID(),
      text: "Second note",
      createdAt: "2026-01-02T00:00:00.000Z",
      updatedAt: "2026-01-02T00:00:00.000Z",
    };

    persistNotes([first, second]);

    expect(loadNotes()).toHaveLength(2);
    expect(loadNotes().map((note) => note.id)).toEqual([first.id, second.id]);
  });

  it("[AC-019] still has the selected note id after it is read back", () => {
    const id = crypto.randomUUID();
    persistSelectedNoteId(id);

    expect(loadSelectedNoteId()).toBe(id);
  });

  it("[AC-019] no longer returns the selected note id once it has been cleared", () => {
    const id = crypto.randomUUID();
    persistSelectedNoteId(id);
    clearSelectedNoteId();

    expect(loadSelectedNoteId()).toBeNull();
  });

  it("[AC-019] reports no notes and no selection when local storage is empty", () => {
    expect(loadNotes()).toEqual([]);
    expect(loadSelectedNoteId()).toBeNull();
  });

  it("[AC-019] ignores unreadable storage content instead of throwing", () => {
    window.localStorage.setItem("notes", "not-json");
    expect(loadNotes()).toEqual([]);
  });

  it("[AC-009] derives the title from the note's first line of text", () => {
    expect(titleOf("Buy milk\nand eggs")).toBe("Buy milk");
  });

  it("[AC-009] trims surrounding whitespace from the first line", () => {
    expect(titleOf("   Buy milk   \nand eggs")).toBe("Buy milk");
  });

  it("[AC-010] shows the Untitled placeholder when the first line is empty", () => {
    expect(titleOf("\nsecond line")).toBe("Untitled");
  });

  it("[AC-010] shows the Untitled placeholder when the first line is only whitespace", () => {
    expect(titleOf("   \nsecond line")).toBe("Untitled");
  });

  it("[AC-010] shows the Untitled placeholder for an empty note", () => {
    expect(titleOf("")).toBe("Untitled");
  });
});
