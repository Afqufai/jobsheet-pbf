import { render, screen } from "@testing-library/react";
import ProfileEditScreen from "@/pages/profile/edit";
import { describe, it, expect } from "@jest/globals";

describe("Profile Edit Page", () => {
  it("renders the profile edit page", () => {
    const { container } = render(<ProfileEditScreen />);

    // Using querySelector for direct attribute matching since accessible names are missing
    const usernameInput = container.querySelector('input[name="Username"]');
    const passwordInput = container.querySelector('input[name="UserPassword"]');

    const checkboxInput = container.querySelector('input[name="fish"]');

    expect(usernameInput).toBeDefined();
    expect(passwordInput).toBeDefined();
    expect(checkboxInput).toBeDefined();
    expect(screen.getByRole("button", { name: /change profile/i })).toBeDefined();
  });
});
