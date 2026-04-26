import { render, screen } from "@testing-library/react";
import { describe, it, expect, jest } from "@jest/globals";
import ProfilePage from "@/pages/profile";
import * as nextAuthReact from "next-auth/react"; // Import as namespace

describe("Profile Page", () => {
  beforeEach(() => {
    jest.clearAllMocks(); // Clear mocks before each test
  });

  it("renders with user data", () => {
    jest.spyOn(nextAuthReact, "useSession").mockReturnValueOnce({
      data: {
        user: {
          fullname: "Test User",
        },
      },
      status: "authenticated",
    });
    render(<ProfilePage />);
    expect(screen.getByText(`Selamat Datang, Test User`)).toBeDefined();
  });

  it("renders without user data", () => {
    jest.spyOn(nextAuthReact, "useSession").mockReturnValueOnce({ data: null, status: "unauthenticated" });
    render(<ProfilePage />);
    expect(screen.getByText("Selamat Datang,")).toBeDefined();
  });
});
