import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "../../../components/layout/navbar";
import { useSession, signIn, signOut } from "next-auth/react";
import Image from "next/image"; // Import Image
import Script from "next/dist/client/script"; // Import Script

// Mock next-auth
jest.mock("next-auth/react");
const mockUseSession = useSession as jest.Mock;
const mockSignIn = signIn as jest.Mock;
const mockSignOut = signOut as jest.Mock;

// Mock next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />;
  },
}));

// Mock next/dist/client/script
jest.mock("next/dist/client/script", () => ({
  __esModule: true,
  default: ({ children, ...props }: any) => {
    // In a test environment, we don't actually want to execute scripts.
    // We can just render a placeholder or ignore the children.
    return <div data-testid="next-script-mock" {...props} />;
  },
}));

describe("Navbar", () => {
  beforeEach(() => {
    // Reset mocks before each test
    mockUseSession.mockReset();
    mockSignIn.mockReset();
    mockSignOut.mockReset();
  });

  it("renders 'Sign In' button when unauthenticated", () => {
    mockUseSession.mockReturnValue({ data: null, status: "unauthenticated" });

    render(<Navbar />);

    expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /sign out/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/welcome,/i)).not.toBeInTheDocument();
  });

  it("calls signIn when 'Sign In' button is clicked", () => {
    mockUseSession.mockReturnValue({ data: null, status: "unauthenticated" });

    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    expect(mockSignIn).toHaveBeenCalledTimes(1);
  });

  it("renders 'Sign Out' button and user info when authenticated", () => {
    const mockUser = { fullname: "Test User", image: "/test-image.png" };
    mockUseSession.mockReturnValue({
      data: { user: mockUser },
      status: "authenticated",
    });

    render(<Navbar />);

    expect(screen.getByText(/welcome, test user/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sign out/i })).toBeInTheDocument();
    expect(screen.getByAltText("Test User")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /sign in/i })).not.toBeInTheDocument();
  });

  it("renders 'Sign Out' button and user info without image when authenticated but no image", () => {
    const mockUser = { fullname: "Test User" };
    mockUseSession.mockReturnValue({
      data: { user: mockUser },
      status: "authenticated",
    });

    render(<Navbar />);

    expect(screen.getByText(/welcome, test user/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sign out/i })).toBeInTheDocument();
    expect(screen.queryByAltText("Test User")).not.toBeInTheDocument(); // No image alt text
    expect(screen.queryByRole("button", { name: /sign in/i })).not.toBeInTheDocument();
  });

  it("calls signOut when 'Sign Out' button is clicked", () => {
    const mockUser = { fullname: "Test User", image: "/test-image.png" };
    mockUseSession.mockReturnValue({
      data: { user: mockUser },
      status: "authenticated",
    });

    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: /sign out/i }));

    expect(mockSignOut).toHaveBeenCalledTimes(1);
  });

  it("renders the 'MyApp' title via script (mocked)", () => {
    mockUseSession.mockReturnValue({ data: null, status: "unauthenticated" });
    render(<Navbar />);
    // The script is mocked, so we just check if the mock was rendered
    expect(screen.getByTestId("next-script-mock")).toBeInTheDocument();
  });
});
