import { render, screen } from "@testing-library/react";
import Custom404 from "@/pages/404";
import { describe, it, expect } from "@jest/globals";

describe("404 Page", () => {
  it("renders the 404 page", () => {
    render(<Custom404 />);
    expect(screen.getByRole("heading", { name: /404 - Halaman Tidak Ditemukan./i })).toBeDefined();
    expect(screen.getByText(/Anda sedang mencari suatu halaman/i)).toBeDefined();
    expect(screen.getByRole("link", { name: /Kembali ke Home/i })).toBeDefined();
  });
});
