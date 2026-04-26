import { render, screen } from "@testing-library/react";
import HalamanAdmin from "@/pages/admin";
import { describe, it, expect } from "@jest/globals";
import '@testing-library/jest-dom';

describe("Admin Page", () => {
  it("renders the admin heading", () => {
    render(<HalamanAdmin />);
    expect(screen.getByRole("heading", { name: /halaman admin/i })).toBeInTheDocument();
  });

  it("renders the welcome message", () => {
    render(<HalamanAdmin />);
    expect(
      screen.getByText(
        /selamat datang di halaman admin! anda memiliki akses penuh ke semua fitur dan data di aplikasi ini./i
      )
    ).toBeInTheDocument();
  });
});
