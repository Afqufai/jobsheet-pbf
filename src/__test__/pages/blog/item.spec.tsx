import { render, screen } from "@testing-library/react";
import * as NextRouter from "next/router"; // Import the actual module to spy on
import { describe, it, expect, jest } from "@jest/globals";
import SlugIdentification from "@/pages/blog/[item]";

// Keep the global mock for next/router, but it should just return a simple object.
// We will spy on useRouter directly instead.
jest.mock("next/router", () => ({
  useRouter: jest.fn(), // This is the function we will spy on
}));

describe("Blog Item Page", () => {
  // Restore all mocks after each test to ensure isolation
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders the blog item with the correct slug from query", () => {
    // Spy on useRouter and mock its return value for this test
    jest.spyOn(NextRouter, 'useRouter').mockReturnValue({
      route: "/blog/[item]",
      pathname: "/blog/[item]",
      query: { slug: "my-blog-post" },
      asPath: "/blog/my-blog-post",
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

    render(<SlugIdentification />);

    expect(
      screen.getByRole("heading", { name: /Halaman Blog Slug/i })
    ).toBeInTheDocument();

    expect(screen.getByText(/Jenis Siput: my-blog-post/i)).toBeInTheDocument();
  });
});
