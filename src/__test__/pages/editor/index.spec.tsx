import HalamanAdmin from '@/pages/editor';
import { render, screen } from '@testing-library/react';

describe('HalamanAdmin', () => {
  it('should render the HalamanAdmin component', () => {
    render(<HalamanAdmin />);
    const heading = screen.getByText('Halaman Admin');
    expect(heading).toBeInTheDocument();
  });

  it('should match snapshot', () => {
    const { container } = render(<HalamanAdmin />);
    expect(container).toMatchSnapshot();
  });
});
