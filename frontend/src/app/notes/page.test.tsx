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
});
