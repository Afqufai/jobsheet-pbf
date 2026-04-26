import { render, screen, act } from "@testing-library/react"; // Import act
import App from "@/pages/_app";
import { SessionProvider } from "next-auth/react";
// Removed AppShell import, as it was not being mocked correctly and causing issues.
import { jest } from "@jest/globals";
import * as NextRouter from "next/router"; // Import the actual module to spy on

// Mock global fetch as early as possible
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({}),
  })
) as jest.Mock;

// Mock the AppShell component - using relative path again
jest.mock("../../components/layout/Appshell", () => {
  return jest.fn(({ children }) => <div data-testid="mock-appshell">{children}</div>);
});

// Mock SessionProvider
jest.mock("next-auth/react", () => {
  const actualModule = jest.requireActual("next-auth/react");
  return {
    ...actualModule,
    SessionProvider: jest.fn(({ children }) => <div data-testid="mock-session-provider">{children}</div>),
    useSession: jest.fn(() => ({ data: null, status: "unauthenticated" })),
  };
});

// Mock the Next.js Script component
jest.mock("next/script", () => {
  return jest.fn(({ children }) => <script>{children}</script>);
});

// Mock a dummy Component to be rendered by _app.tsx
const MockComponent = () => <div data-testid="mock-component">Mock Component Content</div>;

describe("App", () => {
  beforeEach(() => {
    jest.spyOn(NextRouter, 'useRouter').mockReturnValue({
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
      events: { on: jest.fn(), off: jest.fn(), emit: jest.fn() },
    } as any); // Cast to any to satisfy TS, as not all properties might be mocked
  });

  afterEach(() => {
    jest.restoreAllMocks(); // Clean up mocks after each test
  });

  it("renders without crashing", async () => { // Made async
    await act(async () => { // Wrapped in act
      render(
        <App
          Component={MockComponent}
          pageProps={{ session: null }}
          router={{ pathname: "/", route: "/", query: {}, asPath: "/", isLocaleDomain: false, isReady: false, locales: [], defaultLocale: "en", domainLocales: [], isFallback: false, isPreview: false, basePath: "", locale: "en", push: jest.fn(), replace: jest.fn(), reload: jest.fn(), back: jest.fn(), prefetch: jest.fn(), beforePopState: jest.fn(), events: { on: jest.fn(), off: jest.fn(), emit: jest.fn() }, isSsr: false, forward: jest.fn() }}
        />
      );
    });
    expect(screen.getByTestId("mock-appshell")).toBeInTheDocument();
    expect(screen.getByTestId("mock-session-provider")).toBeInTheDocument();
    expect(screen.getByTestId("mock-component")).toBeInTheDocument();
  });

  it("passes session prop to SessionProvider", async () => { // Made async
    const mockSession = { user: { name: "Test User" }, expires: "1" };
    await act(async () => { // Wrapped in act
      render(
        <App
          Component={MockComponent}
          pageProps={{ session: mockSession }}
          router={{ pathname: "/", route: "/", query: {}, asPath: "/", isLocaleDomain: false, isReady: false, locales: [], defaultLocale: "en", domainLocales: [], isFallback: false, isPreview: false, basePath: "", locale: "en", push: jest.fn(), replace: jest.fn(), reload: jest.fn(), back: jest.fn(), prefetch: jest.fn(), beforePopState: jest.fn(), events: { on: jest.fn(), off: jest.fn(), emit: jest.fn() }, isSsr: false, forward: jest.fn() }}
        />
      );
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect((SessionProvider as jest.Mock).mock.calls[0][0].session).toEqual(mockSession);
  });
});
