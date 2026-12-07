import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import RootPage from "./app/page";
import NotesPage from "./app/notes/page";

// The page is a client component and may navigate. There is no App Router
// outside the app, so the two hooks it can reach are stubbed.
const replace = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: () => {}, replace }),
  usePathname: () => "/",
}));

describe("App root", () => {
  it("[AC-016] opens straight to the notes list, with no login or sign-up step", () => {
    replace.mockClear();
    render(<RootPage />);
    expect(replace).toHaveBeenCalledWith("/notes");
  });

  it("[AC-016] the notes list shows immediately with no login, account creation or auth step", () => {
    window.localStorage.clear();
    render(<NotesPage />);
    expect(screen.getByText("Notes")).toBeInTheDocument();
    expect(screen.queryByText(/sign in/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/log in/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/sign up/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/create account/i)).not.toBeInTheDocument();
    expect(screen.queryByTestId("new-note-btn")).toBeInTheDocument();
  });
});
