import { render, screen } from '@testing-library/react';
import HalamanProdukStatic, { getStaticProps } from '@/pages/produk/static';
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

describe('HalamanProdukStatic', () => {
  const mockProducts: ProductType[] = [
    {
      id: '1',
      name: 'Static Product 1',
      price: 100,
      image: '/static-image-1.jpg',
      category: 'Static Category',
      description: 'Static Description 1',
    },
    {
      id: '2',
      name: 'Static Product 2',
      price: 200,
      image: '/static-image-2.jpg',
      category: 'Static Category',
      description: 'Static Description 2',
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the HalamanProdukStatic component with product data', () => {
    render(<HalamanProdukStatic products={mockProducts} />);
    expect(screen.getByText(/Halaman Produk Static/i)).toBeInTheDocument();
    expect(screen.getByText(/Static Product 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Static Product 2/i)).toBeInTheDocument();
  });

  it('should match snapshot', () => {
    const { container } = render(<HalamanProdukStatic products={mockProducts} />);
    expect(container).toMatchSnapshot();
  });
});

describe('getStaticProps', () => {
  it('should return product data as props with revalidate', async () => {
    const mockProductsData: ProductType[] = [
      {
        id: '1',
        name: 'Fetched Static Product 1',
        price: 100,
        image: '/fetched-static-image-1.jpg',
        category: 'Fetched Static Category',
        description: 'Fetched Static Description 1',
      },
    ];

    mockFetch.mockResolvedValueOnce({
      json: () => Promise.resolve({ data: mockProductsData }),
    } as Response);

    const result = await getStaticProps();

    expect(result).toEqual({
      props: {
        products: mockProductsData,
      },
      revalidate: 10,
    });
    expect(mockFetch).toHaveBeenCalledWith('http://127.0.0.1:3000/api/produk');
  });
});
