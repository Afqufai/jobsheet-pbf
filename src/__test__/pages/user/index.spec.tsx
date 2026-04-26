import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "@jest/globals";
import UserSettingPage from "@/pages/user";

describe("User Setting Page", () => {
  it("renders the user setting page with correct text and button", () => {
    render(<UserSettingPage />);

    // Assert that the text "User Setting Page" is rendered
    expect(
      screen.getByText(/User Setting Page/i)
    ).toBeInTheDocument();

    // Assert that the button "Enable Fish" is rendered
    expect(
      screen.getByRole("button", { name: /Enable Fish/i })
    ).toBeInTheDocument();
  });
});