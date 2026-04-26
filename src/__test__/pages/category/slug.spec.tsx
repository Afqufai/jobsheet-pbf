import { render, screen } from "@testing-library/react";
import { describe, it, expect, jest } from "@jest/globals";
import CategoryPage from "@/pages/category/[...slug]";
import * as nextRouter from "next/router";
import '@testing-library/jest-dom';

describe("Category Page", () => {
  let routerSpy;

  beforeEach(() => {
    routerSpy = jest.spyOn(nextRouter, "useRouter");
  });

  afterEach(() => {
    routerSpy.mockRestore();
  });

  it("renders with multiple slugs (categories)", () => {
    routerSpy.mockReturnValue({
      query: { slug: ["electronics", "laptops", "gaming"] },
    });
    render(<CategoryPage />);
    expect(screen.getByText("Halaman Kategori")).toBeInTheDocument();
    expect(screen.getByText("List Kategori:")).toBeInTheDocument();
    expect(screen.getByText("electronics")).toBeInTheDocument();
    expect(screen.getByText("laptops")).toBeInTheDocument();
    expect(screen.getByText("gaming")).toBeInTheDocument();
  });

  it("renders with a single slug (category)", () => {
    routerSpy.mockReturnValue({
      query: { slug: "shoes" },
    });
    render(<CategoryPage />);
    expect(screen.getByText("Halaman Kategori")).toBeInTheDocument();
    expect(screen.getByText("List Kategori:")).toBeInTheDocument();
    expect(screen.getByText("query.slug")).toBeInTheDocument(); // Expecting "query.slug" due to the way the component handles single string slug
  });

  it("renders with no slug", () => {
    routerSpy.mockReturnValue({
      query: {},
    });
    render(<CategoryPage />);
    expect(screen.getByText("Halaman Kategori")).toBeInTheDocument();
    expect(screen.getByText("List Kategori:")).toBeInTheDocument();
    expect(screen.getByText("query.slug")).toBeInTheDocument(); // Expecting "query.slug" if no slug
  });
});
