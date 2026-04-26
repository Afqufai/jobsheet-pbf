import { render, screen } from "@testing-library/react";
import Footer from "@/components/layout/footer";
import { describe, it, expect } from "@jest/globals";

describe("Footer Component", () => {
  it("renders footer correctly", () => {
    render(<Footer />);
    const footerText = screen.getByText(
      "(c) 2026 - The Greatest Footer That Ever Lived"
    );
    expect(footerText).toBeDefined();
  });
});
