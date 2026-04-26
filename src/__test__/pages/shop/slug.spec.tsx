import { render, screen } from "@testing-library/react";
import { useRouter } from "next/router";
import { describe, it, expect, jest } from "@jest/globals";
import HalamanToko from "@/pages/shop/[[...slug]]";

// Mock useRouter
jest.mock("next/router", () => ({
  useRouter: jest.fn().mockImplementation(() => ({
    route: "/",
    pathname: "",
    query: {},
    asPath: "",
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
  })),
}));

describe("Shop Page", () => {
  it("renders the shop page with 'Semua Kategori' when no slug is provided", () => {
    (useRouter as jest.Mock).mockImplementationOnce(() => ({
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
    }));

    render(<HalamanToko />);

    expect(
      screen.getByRole("heading", { name: /Halaman Toko/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Kategori: Semua Kategori/i)).toBeInTheDocument();
  });

  it("renders the shop page with a single slug", () => {
    (useRouter as jest.Mock).mockImplementationOnce(() => ({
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
    }));

    render(<HalamanToko />);

    expect(screen.getByText(/Toko : electronics/i)).toBeInTheDocument();
    expect(screen.getByText(/Kategori: electronics/i)).toBeInTheDocument();
  });

  it("renders the shop page with multiple slugs", () => {
    (useRouter as jest.Mock).mockImplementationOnce(() => ({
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
    }));

    render(<HalamanToko />);

    expect(screen.getByText(/Toko : electronics-phones/i)).toBeInTheDocument();
    expect(screen.getByText(/Kategori: electronics/i)).toBeInTheDocument();
  });
});