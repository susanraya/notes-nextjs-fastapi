import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { saveNote, updateNote } from "@/lib/notes";
import { persistNotes, type Note } from "@/lib/notes-storage";

import Page from "./page";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

describe("Notes", () => {
  beforeEach(() => {
    push.mockClear();
    window.localStorage.clear();
  });

  it("[AC-003] shows no notes when none have been saved", () => {
    render(<Page />);
    expect(screen.getByText("No notes yet")).toBeInTheDocument();
    expect(screen.queryAllByTestId("note-item")).toHaveLength(0);
  });

  it("[AC-001] lists a saved note", () => {
    saveNote("Buy milk\nand eggs");
    render(<Page />);
    expect(screen.getAllByTestId("note-item")).toHaveLength(1);
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
  });

  it("[AC-001] navigates to the note screen to create a new one", async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.click(screen.getByTestId("new-note-btn"));
    expect(push).toHaveBeenCalledWith("/note");
  });

  it("[AC-007] removes a deleted note from the list and from storage", async () => {
    const user = userEvent.setup();
    saveNote("Buy milk");
    render(<Page />);

    await user.click(screen.getByTestId("delete-note-btn"));

    expect(screen.queryAllByTestId("note-item")).toHaveLength(0);
    expect(screen.getByText("No notes yet")).toBeInTheDocument();
    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored).toHaveLength(0);
  });

  it("[AC-008] does not show the deleted note after the list is reloaded", async () => {
    const user = userEvent.setup();
    saveNote("Buy milk");
    const { unmount } = render(<Page />);

    await user.click(screen.getByTestId("delete-note-btn"));
    unmount();

    render(<Page />);
    expect(screen.queryAllByTestId("note-item")).toHaveLength(0);
  });

  it("[AC-017] never shows a PIN, passcode or password field on the notes list", () => {
    saveNote("Buy milk");
    render(<Page />);
    expect(screen.queryByLabelText(/pin|passcode|password/i)).toBeNull();
    expect(document.querySelector('input[type="password"]')).toBeNull();
    expect(screen.queryByText(/enter.*pin|enter.*passcode|enter.*password/i)).toBeNull();
  });

  it("[AC-009] shows the first line of text as the note's title in the list", () => {
    saveNote("Buy milk\nand eggs");
    render(<Page />);
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.queryByText("Buy milk\nand eggs")).toBeNull();
  });

  it("[AC-010] shows the Untitled placeholder for a note whose first line is blank", () => {
    saveNote("   \nsecond line of text");
    render(<Page />);
    expect(screen.getByText("Untitled")).toBeInTheDocument();
  });

  it("[AC-011] lists several notes edited at different times with the most recently edited at the top", () => {
    const older: Note = {
      id: crypto.randomUUID(),
      text: "Older note",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
    const newer: Note = {
      id: crypto.randomUUID(),
      text: "Newer note",
      createdAt: "2026-01-02T00:00:00.000Z",
      updatedAt: "2026-01-02T00:00:00.000Z",
    };
    // Persist the older note last, so the order only comes from sorting by
    // most recently edited and not from insertion order.
    persistNotes([older, newer]);

    render(<Page />);

    const items = screen.getAllByTestId("note-item");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("Newer note");
    expect(items[1]).toHaveTextContent("Older note");
  });

  it("[AC-012] moves a note to the top of the list once its edit is saved", () => {
    const toBeEdited: Note = {
      id: crypto.randomUUID(),
      text: "Was lower in the list",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
    const stillNewer: Note = {
      id: crypto.randomUUID(),
      text: "Already recent",
      createdAt: "2026-01-02T00:00:00.000Z",
      updatedAt: "2026-01-02T00:00:00.000Z",
    };
    persistNotes([toBeEdited, stillNewer]);

    // Simulate the edit being saved on the Note screen (AC-006/AC-012: this
    // bumps the note's recency).
    updateNote(toBeEdited.id, "Was lower in the list, now edited");

    render(<Page />);

    const items = screen.getAllByTestId("note-item");
    expect(items[0]).toHaveTextContent("Was lower in the list, now edited");
    expect(items[1]).toHaveTextContent("Already recent");
  });

  it("[AC-013] narrows the list in real time to notes whose text contains the typed keyword", async () => {
    const user = userEvent.setup();
    saveNote("Buy milk");
    saveNote("Walk the dog");
    render(<Page />);

    expect(screen.getAllByTestId("note-item")).toHaveLength(2);

    await user.type(screen.getByTestId("search-input"), "milk");

    expect(screen.getAllByTestId("note-item")).toHaveLength(1);
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.queryByText("Walk the dog")).toBeNull();
  });

  it("[AC-014] shows the full flat list again once the search field is cleared", async () => {
    const user = userEvent.setup();
    saveNote("Buy milk");
    saveNote("Walk the dog");
    render(<Page />);

    const input = screen.getByTestId("search-input");
    await user.type(input, "milk");
    expect(screen.getAllByTestId("note-item")).toHaveLength(1);

    await user.clear(input);

    expect(screen.getAllByTestId("note-item")).toHaveLength(2);
    expect(screen.queryByTestId("no-results")).toBeNull();
  });

  it("[AC-015] shows an empty result state when the keyword matches no notes", async () => {
    const user = userEvent.setup();
    saveNote("Buy milk");
    render(<Page />);

    await user.type(screen.getByTestId("search-input"), "xyz-no-match");

    expect(screen.queryAllByTestId("note-item")).toHaveLength(0);
    expect(screen.getByTestId("no-results")).toBeInTheDocument();
    expect(screen.getByText("No matching notes")).toBeInTheDocument();
  });

  it("[AC-021] stacks the title and the new-note button and widens the button on a narrow screen, and sits them side by side on a wide one", () => {
    saveNote("Buy milk");
    render(<Page />);

    const header = screen.getByText("Notes").parentElement;
    expect(header?.className).toContain("flex-col");
    expect(header?.className).toContain("sm:flex-row");
    expect(screen.getByTestId("new-note-btn").className).toContain("w-full");
    expect(screen.getByTestId("new-note-btn").className).toContain("sm:w-auto");
  });

  it("[AC-018] keeps the saved note only in this browser's storage, with no network request", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    saveNote("Buy milk");
    render(<Page />);

    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    const stored = JSON.parse(window.localStorage.getItem("notes") ?? "[]");
    expect(stored[0].text).toBe("Buy milk");
    fetchSpy.mockRestore();
  });
});
