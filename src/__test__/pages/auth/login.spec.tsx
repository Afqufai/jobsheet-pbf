import { render, screen } from "@testing-library/react";
import LoginPage from "@/pages/auth/login";
import { describe, it, expect, jest } from "@jest/globals";
import { RouterContext } from "next/dist/shared/lib/router-context.shared-runtime";

function createMockRouter(router) {
  return {
    basePath: "",
    pathname: "/",
    route: "/",
    query: {},
    asPath: "/",
    push: jest.fn(),
    replace: jest.fn(),
    reload: jest.fn(),
    back: jest.fn(),
    prefetch: jest.fn(),
    beforePopState: jest.fn(),
    events: {
      on: jest.fn(),
      off: jest.fn(),
      emit: jest.fn(),
    },
    isFallback: false,
    ...router,
  };
}

describe("Login Page", () => {
  it("renders without crashing", () => {
    const router = createMockRouter({});
    render(
      <RouterContext.Provider value={router}>
        <LoginPage />
      </RouterContext.Provider>
    );
  });
});

