import { render, screen } from '@testing-library/react';
import HalamanProdukServer, { getServerSideProps } from '@/pages/produk/server';
import { ProductType } from '@/types/product.type';

// Mock the fetch function globally
const mockFetch = jest.spyOn(global, 'fetch');

// Mock the TampilanProduk component as it's an external dependency
jest.mock('@/views/produk', () => {
  return ({ products }: { products: ProductType[] }) => (
    <div data-testid="tampilan-produk-mock">
      {products.map((product) => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
});

describe('HalamanProdukServer', () => {
  const mockProducts: ProductType[] = [
    {
      id: '1',
      name: 'Server Product 1',
      price: 100,
      image: '/server-image-1.jpg',
      category: 'Server Category',
      description: 'Server Description 1',
    },
    {
      id: '2',
      name: 'Server Product 2',
      price: 200,
      image: '/server-image-2.jpg',
      category: 'Server Category',
      description: 'Server Description 2',
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the HalamanProdukServer component with product data', () => {
    render(<HalamanProdukServer products={mockProducts} />);
    expect(screen.getByText(/Halaman Produk Server/i)).toBeInTheDocument();
    expect(screen.getByText(/Server Product 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Server Product 2/i)).toBeInTheDocument();
  });

  it('should match snapshot', () => {
    const { container } = render(<HalamanProdukServer products={mockProducts} />);
    expect(container).toMatchSnapshot();
  });
});

describe('getServerSideProps', () => {
  it('should return product data as props', async () => {
    const mockProductsData: ProductType[] = [
      {
        id: '1',
        name: 'Fetched Product 1',
        price: 100,
        image: '/fetched-image-1.jpg',
        category: 'Fetched Category',
        description: 'Fetched Description 1',
      },
    ];

    mockFetch.mockResolvedValueOnce({
      json: () => Promise.resolve({ data: mockProductsData }),
    } as Response);

    const result = await getServerSideProps();

    expect(result).toEqual({
      props: {
        products: mockProductsData,
      },
    });
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:3000/api/produk');
  });
});
