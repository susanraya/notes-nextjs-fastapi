import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getNote, listNotes, saveNote, selectNote } from "@/lib/notes";

import Page from "./page";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

describe("Note", () => {
  beforeEach(() => {
    push.mockClear();
    window.localStorage.clear();
  });

  it("[AC-002] offers only a plain text box, with no formatting, image or attachment controls", () => {
    render(<Page />);
    expect(screen.getByTestId("note-text")).toBeInTheDocument();
    expect(screen.getByTestId("note-text").tagName).toBe("TEXTAREA");
    expect(
      screen.queryByRole("button", { name: /bold|italic|image|attach|upload|format/i }),
    ).toBeNull();
  });

  it("[AC-001] saves exactly the typed plain text and appears in the notes list when the note is left", async () => {
    const user = userEvent.setup();
    render(<Page />);

    await user.type(screen.getByTestId("note-text"), "Buy milk");
    await user.click(screen.getByTestId("back-to-notes-btn"));

    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored).toHaveLength(1);
    expect(stored[0].text).toBe("Buy milk");
    expect(push).toHaveBeenCalledWith("/notes");
  });

  it("[AC-003] persists no note when the note is left without typing anything", async () => {
    const user = userEvent.setup();
    render(<Page />);

    await user.click(screen.getByTestId("back-to-notes-btn"));

    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored).toHaveLength(0);
    expect(push).toHaveBeenCalledWith("/notes");
  });

  it("[AC-003] persists no note when only whitespace was typed", async () => {
    const user = userEvent.setup();
    render(<Page />);

    await user.type(screen.getByTestId("note-text"), "   ");
    await user.click(screen.getByTestId("back-to-notes-btn"));

    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored).toHaveLength(0);
  });

  it("[AC-004] shows the full plain-text content of a selected note", () => {
    const note = saveNote("Buy milk\nand eggs\nand bread");
    selectNote(note!.id);

    render(<Page />);

    expect(screen.getByTestId("note-content")).toHaveTextContent("Buy milk");
    expect(screen.getByTestId("note-content")).toHaveTextContent("and eggs");
    expect(screen.getByTestId("note-content")).toHaveTextContent("and bread");
    expect(screen.queryByTestId("note-text")).toBeNull();
  });

  it("[AC-004] returns to the notes list and clears the selection when leaving", async () => {
    const user = userEvent.setup();
    const note = saveNote("Buy milk");
    selectNote(note!.id);

    render(<Page />);
    await user.click(screen.getByTestId("back-to-notes-btn"));

    expect(window.localStorage.getItem("selected-note-id")).toBeNull();
    expect(push).toHaveBeenCalledWith("/notes");
    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored).toHaveLength(1);
  });

  it("[AC-009] shows the note's first line of text as its title", () => {
    const note = saveNote("Buy milk\nand eggs\nand bread");
    selectNote(note!.id);

    render(<Page />);

    expect(screen.getByTestId("note-title")).toHaveTextContent("Buy milk");
  });

  it("[AC-010] shows the Untitled placeholder when the first line is blank", () => {
    const note = saveNote("   \nsecond line of text");
    selectNote(note!.id);

    render(<Page />);

    expect(screen.getByTestId("note-title")).toHaveTextContent("Untitled");
  });

  it("[AC-005] shows the updated text after the edit is saved and viewed again", async () => {
    const user = userEvent.setup();
    const note = saveNote("Buy milk");
    selectNote(note!.id);

    render(<Page />);

    await user.click(screen.getByTestId("edit-note-btn"));
    await user.clear(screen.getByTestId("note-edit-text"));
    await user.type(screen.getByTestId("note-edit-text"), "Buy oat milk");
    await user.click(screen.getByTestId("save-note-btn"));

    expect(screen.getByTestId("note-content")).toHaveTextContent("Buy oat milk");
    expect(screen.queryByTestId("note-edit-text")).toBeNull();

    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored).toHaveLength(1);
    expect(stored[0].text).toBe("Buy oat milk");
  });

  it("[AC-006] treats an edited note as the most recently edited one for ordering", async () => {
    const user = userEvent.setup();
    const older = saveNote("Older note");
    const newer = saveNote("Newer note");
    selectNote(older!.id);

    render(<Page />);

    await user.click(screen.getByTestId("edit-note-btn"));
    await user.clear(screen.getByTestId("note-edit-text"));
    await user.type(screen.getByTestId("note-edit-text"), "Older note, edited");
    await user.click(screen.getByTestId("save-note-btn"));

    const ordered = listNotes();
    expect(ordered[0].id).toBe(older!.id);
    expect(ordered[0].text).toBe("Older note, edited");
    expect(ordered[1].id).toBe(newer!.id);
  });

  it("[AC-007] removes the note from the list and makes it no longer retrievable", async () => {
    const user = userEvent.setup();
    const note = saveNote("Buy milk");
    selectNote(note!.id);

    render(<Page />);
    await user.click(screen.getByTestId("delete-note-btn"));

    expect(push).toHaveBeenCalledWith("/notes");
    expect(getNote(note!.id)).toBeUndefined();
    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored).toHaveLength(0);
  });

  it("[AC-008] keeps the deleted note gone after the selection is reopened", async () => {
    const user = userEvent.setup();
    const note = saveNote("Buy milk");
    selectNote(note!.id);

    const { unmount } = render(<Page />);
    await user.click(screen.getByTestId("delete-note-btn"));
    unmount();

    selectNote(note!.id);
    render(<Page />);

    expect(screen.queryByTestId("note-content")).toBeNull();
    expect(getNote(note!.id)).toBeUndefined();
  });

  it("[AC-017] never shows a PIN, passcode or password field when creating or viewing a note", () => {
    const note = saveNote("Buy milk");
    selectNote(note!.id);
    render(<Page />);

    expect(screen.queryByLabelText(/pin|passcode|password/i)).toBeNull();
    expect(document.querySelector('input[type="password"]')).toBeNull();
    expect(screen.queryByText(/enter.*pin|enter.*passcode|enter.*password/i)).toBeNull();
  });

  it("[AC-021] lays out the edit and delete actions so they wrap instead of overflowing a narrow screen", () => {
    const note = saveNote("Buy milk");
    selectNote(note!.id);
    render(<Page />);

    const editButton = screen.getByTestId("edit-note-btn");
    const deleteButton = screen.getByTestId("delete-note-btn");
    const actions = editButton.parentElement;

    expect(actions).toBe(deleteButton.parentElement);
    expect(actions?.className).toContain("flex-wrap");
  });

  it("[AC-018] saves and reads the note only through this browser's storage, with no network request", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<Page />);

    await user.type(screen.getByTestId("note-text"), "Buy milk");
    await user.click(screen.getByTestId("back-to-notes-btn"));

    expect(fetchSpy).not.toHaveBeenCalled();
    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored[0].text).toBe("Buy milk");
    fetchSpy.mockRestore();
  });
});
