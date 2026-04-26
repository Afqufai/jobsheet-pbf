import { render, screen } from "@testing-library/react";
import HomePage from "@/pages/index";
import { describe, it, expect } from "@jest/globals";

describe("Home Page", () => {
  it("renders the main heading", () => {
    render(<HomePage />);
    const heading = screen.getByRole("heading", {
      name: /Praktikum Next.js Pages Router/i,
    });
    expect(heading).toBeDefined();
  });
});
