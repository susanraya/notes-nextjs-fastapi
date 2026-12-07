import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

describe("About & storage", () => {
  beforeEach(() => {
    push.mockClear();
  });

  it("[AC-018] says note content lives only on this device and is never copied anywhere else", () => {
    render(<Page />);
    expect(
      screen.getByText(
        "Everything you write lives in this browser's own database on this device. Nothing is copied anywhere else, which is also why nothing can be restored.",
      ),
    ).toBeInTheDocument();
  });

  it("[AC-018] says note text is never sent to a server and is never synced to other devices", async () => {
    const user = userEvent.setup();
    render(<Page />);

    await user.click(screen.getByRole("button", { name: "Privacy" }));

    expect(screen.getByText("Note text sent to a server")).toBeInTheDocument();
    expect(screen.getByText("Sync to other devices")).toBeInTheDocument();
    const neverAnswers = screen.getAllByText("Never");
    expect(neverAnswers.length).toBeGreaterThanOrEqual(2);
  });

  it("[AC-017] says there is no account and no lock screen, and that a PIN or passcode lock is not offered", async () => {
    const user = userEvent.setup();
    render(<Page />);

    await user.click(screen.getByRole("button", { name: "Privacy" }));

    expect(
      screen.getByText(
        "There is no account and no lock screen. Your notes are private because they never leave this device, not because something is guarding them.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("PIN or passcode lock")).toBeInTheDocument();
    expect(screen.getByText("Not offered")).toBeInTheDocument();
  });

  it("[AC-017] never shows a PIN, passcode or password entry field anywhere on the page", () => {
    render(<Page />);
    expect(document.querySelector('input[type="password"]')).toBeNull();
    expect(screen.queryByLabelText(/^pin$|^passcode$|^password$/i)).toBeNull();
  });
});
