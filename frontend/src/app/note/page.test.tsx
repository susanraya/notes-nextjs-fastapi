import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { saveNote, selectNote } from "@/lib/notes";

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
});
