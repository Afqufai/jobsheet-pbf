import { render, screen } from "@testing-library/react";
import * as NextRouter from "next/router"; // Import the actual module to spy on
import { describe, it, expect, jest } from "@jest/globals";
import HalamanToko from "@/pages/shop/[[...slug]]";

// Keep the global mock for next/router, but it should just return a simple object.
// We will spy on useRouter directly instead.
jest.mock("next/router", () => ({
  useRouter: jest.fn(), // This is the function we will spy on
}));

describe("Shop Page", () => {
  // Restore all mocks after each test to ensure isolation
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders the shop page with 'Semua Kategori' when no slug is provided", () => {
    jest.spyOn(NextRouter, 'useRouter').mockReturnValue({
      route: "/shop",
      pathname: "/shop",
      query: {},
      asPath: "/shop",
      push: jest.fn(),
      replace: jest.fn(),
      reload: jest.fn(),
      back: jest.fn(),
      prefetch: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
        emit: jest.fn(),
      },
      isFallback: false,
      isReady: true,
    });

    render(<HalamanToko />);

    expect(
      screen.getByRole("heading", { name: /Halaman Toko/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Kategori: Semua Kategori/i)).toBeInTheDocument();
  });

  it("renders the shop page with a single slug", () => {
    jest.spyOn(NextRouter, 'useRouter').mockReturnValue({
      route: "/shop/[...slug]",
      pathname: "/shop/electronics",
      query: { slug: ["electronics"] },
      asPath: "/shop/electronics",
      push: jest.fn(),
      replace: jest.fn(),
      reload: jest.fn(),
      back: jest.fn(),
      prefetch: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
        emit: jest.fn(),
      },
      isFallback: false,
      isReady: true,
    });

    render(<HalamanToko />);

    expect(screen.getByText(/Toko : electronics/i)).toBeInTheDocument();
    expect(screen.getByText(/Kategori: electronics/i)).toBeInTheDocument();
  });

  it("renders the shop page with multiple slugs", () => {
    jest.spyOn(NextRouter, 'useRouter').mockReturnValue({
      route: "/shop/[...slug]",
      pathname: "/shop/electronics/phones",
      query: { slug: ["electronics", "phones"] },
      asPath: "/shop/electronics/phones",
      push: jest.fn(),
      replace: jest.fn(),
      reload: jest.fn(),
      back: jest.fn(),
      prefetch: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
        emit: jest.fn(),
      },
      isFallback: false,
      isReady: true,
    });

    render(<HalamanToko />);

    expect(screen.getByText(/Toko : electronics-phones/i)).toBeInTheDocument();
    expect(screen.getByText(/Kategori: electronics/i)).toBeInTheDocument();
  });
});