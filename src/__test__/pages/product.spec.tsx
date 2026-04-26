import { render, screen } from "@testing-library/react";
import TampilanProduk from "@/views/produk";
import { describe, it, expect, jest } from "@jest/globals";

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/product",
      pathname: "",
      query: {},
      asPath: "",
      push: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
      beforePopState: jest.fn(() => null),
      prefetch: jest.fn(() => null),
      isReady: true,
    };
  },
}));

jest.mock("next/link", () => {
  return ({ children }: any) => {
    return children;
  };
});

const prods = [
    {
    id: "prod-02",
    name: "Yellow Door",
    prize: 8500000,
    image: "/gateway.png",
    category: "Doors",
  }
]

describe("Product Page", () => {
  it("renders product page correctly", () => {
    const page = render(<TampilanProduk products={prods} />);
    expect(screen.getByTestId("title").textContent).toBe("Daftar Produk");
    expect(page).toMatchSnapshot();
  });
});



