import { render, screen } from "@testing-library/react";
import { useRouter } from "next/router";
import { describe, it, expect, jest } from "@jest/globals";
import SlugIdentification from "@/pages/blog/[item]";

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

describe("Blog Item Page", () => {
  it("renders the blog item with the correct slug from query", () => {
    (useRouter as jest.Mock).mockImplementationOnce(() => ({
      route: "/blog/[item]",
      pathname: "/blog/[item]",
      query: { item: "my-blog-post" },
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
    }));

    render(<SlugIdentification />);

    expect(
      screen.getByRole("heading", { name: /Halaman Blog Slug/i })
    ).toBeInTheDocument();

    expect(screen.getByText(/Jenis Siput: my-blog-post/i)).toBeInTheDocument();
  });
});
