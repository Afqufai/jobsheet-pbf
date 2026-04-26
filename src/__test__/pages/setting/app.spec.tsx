import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "@jest/globals";
import AppSetting from "@/pages/setting/app";

describe("App Setting Page", () => {
  it("renders the app setting page with correct text and button", () => {
    render(<AppSetting />);

    // Assert that the text "App Setting Page" is rendered
    expect(
      screen.getByText(/App Setting Page/i)
    ).toBeInTheDocument();

    // Assert that the button "Use Fish Theme" is rendered
    expect(
      screen.getByRole("button", { name: /Use Fish Theme/i })
    ).toBeInTheDocument();

    // Assert that the note is rendered
    expect(
        screen.getByText(/Note: Fish will occasionally appear/i)
      ).toBeInTheDocument();
  });
});