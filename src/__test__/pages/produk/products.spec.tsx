import { render, screen } from '@testing-library/react';
import HalamanProduk, { getStaticPaths, getStaticProps } from '@/pages/produk/[products]';
import * as fetchModule from 'node-fetch'; // Import the module for mocking
import { ProductType } from '@/types/product.type';

// Mock the fetch function globally
const mockFetch = jest.spyOn(global, 'fetch');

describe('HalamanProduk', () => {
  const mockProduct: ProductType = {
    id: '1',
    name: 'Test Product',
    price: 100,
    image: '/test-image.jpg',
    category: 'Test Category',
    description: 'Test Description',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the HalamanProduk component with product data', () => {
    render(<HalamanProduk products={mockProduct} />);
    expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Description/i)).toBeInTheDocument();
  });

  it('should match snapshot', () => {
    const { container } = render(<HalamanProduk products={mockProduct} />);
    expect(container).toMatchSnapshot();
  });
});

describe('getStaticPaths', () => {
  it('should return paths for products', async () => {
    mockFetch.mockResolvedValueOnce({
      json: () => Promise.resolve({ data: [{ id: '1' }, { id: '2' }] }),
    } as Response);

    const result = await getStaticPaths();

    expect(result).toEqual({
      paths: [{ params: { products: '1' } }, { params: { products: '2' } }],
      fallback: false,
    });
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:3000/api/products');
  });
});

describe('getStaticProps', () => {
  it('should return product data as props', async () => {
    const mockProductData: ProductType = {
      id: '1',
      name: 'Test Product',
      price: 100,
      image: '/test-image.jpg',
      category: 'Test Category',
      description: 'Test Description',
    };

    mockFetch.mockResolvedValueOnce({
      json: () => Promise.resolve({ data: mockProductData }),
    } as Response);

    const context = {
      params: { products: '1' },
    };
    const result = await getStaticProps(context as any);

    expect(result).toEqual({
      props: {
        products: mockProductData,
      },
    });
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:3000/api/produk/1');
  });
});
