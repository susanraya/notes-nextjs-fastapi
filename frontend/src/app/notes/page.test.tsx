import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { saveNote } from "@/lib/notes";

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
