import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "@jest/globals";
import PasswordSettings from "@/pages/setting/user/password";

describe("Password Settings Page", () => {
  it("renders the password setting page with correct text and buttons", () => {
    render(<PasswordSettings />);

    // Assert that the text "Password Setting Page" is rendered
    expect(
      screen.getByText(/Password Setting Page/i)
    ).toBeInTheDocument();

    // Assert that the "Enable Fishcryption" button is rendered
    expect(
      screen.getByRole("button", { name: /Enable Fishcryption/i })
    ).toBeInTheDocument();

    // Assert that the "Enable 2Factor Fishcryption" button is rendered
    expect(
      screen.getByRole("button", { name: /Enable 2Factor Fishcryption/i })
    ).toBeInTheDocument();
  });
});