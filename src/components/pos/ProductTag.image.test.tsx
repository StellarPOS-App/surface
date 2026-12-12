import { fireEvent, screen } from '@testing-library/react';
import { renderWithProviders, makeProduct } from '@/test/utils';
import ProductTag from './ProductTag';
it('removes the placeholder after load or error and resets it for a new image', () => {
  const props = { product: makeProduct({ imageUrl: '/first.png' }), inCart: 0, onAdd: vi.fn() };
  const { container, rerender } = renderWithProviders(<ProductTag {...props} />);
  const placeholder = () => container.querySelector('span.animate-pulse');
  expect(placeholder()).not.toBeNull();
  fireEvent.load(container.querySelector('img')!);
  expect(placeholder()).toBeNull();
  rerender(<ProductTag {...props} product={{ ...props.product, imageUrl: '/second.png' }} />);
  expect(placeholder()).not.toBeNull();
  fireEvent.error(container.querySelector('img')!);
  expect(placeholder()).toBeNull();
  expect(screen.getByRole('button', { name: /add/i })).toBeEnabled();
});
