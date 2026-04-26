import { render, screen } from "@testing-library/react";
import ProdukIndexPage from "../../../pages/produk/index";
import useSWR from "swr";
import { useRouter } from "next/router";
import TampilanProduk from "../../../views/produk"; // Import the actual component

// Mock useSWR
jest.mock("swr");
const mockUseSWR = useSWR as jest.Mock;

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
// Cast useRouter to JestMock and export it for individual test mocking if needed
const mockUseRouter = useRouter as jest.Mock;


// Mock TampilanProduk component
jest.mock("../../../views/produk", () => {
  return jest.fn(({ products = [] }) => ( // Provide a default empty array
    <div data-testid="tampilan-produk-mock">
      {products.map((product: any) => (
        <span key={product.id} data-testid="product-item">{product.name}</span>
      ))}
    </div>
  ));
});
const MockTampilanProduk = TampilanProduk as jest.Mock;

describe("ProdukIndexPage", () => {
  beforeEach(() => {
    mockUseSWR.mockReset();
    // Reset router mock to default before each test
    mockUseRouter.mockClear();
    mockUseRouter.mockImplementation(() => ({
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
    }));

    MockTampilanProduk.mockClear(); // Clear mock calls for the component
  });

  it("renders TampilanProduk with empty products when loading", () => {
    mockUseSWR.mockReturnValue({ data: undefined, error: undefined, isLoading: true });

    render(<ProdukIndexPage />);

    expect(screen.getByTestId("tampilan-produk-mock")).toBeInTheDocument();
    expect(MockTampilanProduk).toHaveBeenCalledWith(
      expect.objectContaining({
        products: [],
      }),
      undefined // Explicitly expect the undefined second argument
    );
    expect(screen.queryByTestId("product-item")).not.toBeInTheDocument();
  });

  it("renders TampilanProduk with fetched products when data is available", () => {
    const mockProducts = [
      { id: 1, name: "Product A" },
      { id: 2, name: "Product B" },
    ];
    mockUseSWR.mockReturnValue({
      data: { data: mockProducts },
      error: undefined,
      isLoading: false,
    });

    render(<ProdukIndexPage />);

    expect(screen.getByTestId("tampilan-produk-mock")).toBeInTheDocument();
    expect(MockTampilanProduk).toHaveBeenCalledWith(
      expect.objectContaining({
        products: mockProducts,
      }),
      undefined // Explicitly expect the undefined second argument
    );
    expect(screen.getByText("Product A")).toBeInTheDocument();
    expect(screen.getByText("Product B")).toBeInTheDocument();
  });

  it("renders TampilanProduk with empty products when there is an error", () => {
    mockUseSWR.mockReturnValue({ data: undefined, error: new Error("Failed to fetch"), isLoading: false });

    render(<ProdukIndexPage />);

    expect(screen.getByTestId("tampilan-produk-mock")).toBeInTheDocument();
    expect(MockTampilanProduk).toHaveBeenCalledWith(
      expect.objectContaining({
        products: undefined,
      }),
      undefined // Explicitly expect the undefined second argument
    );
    expect(screen.queryByTestId("product-item")).not.toBeInTheDocument();
  });
});
