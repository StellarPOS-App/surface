import { act, screen } from '@testing-library/react';
import { renderWithProviders, makeProduct } from '@/test/utils';
import { useCartStore } from '@/stores/cartStore';
import { formatCurrency } from '@/utils/helpers';
import MobileOrderBar from './MobileOrderBar';
vi.mock('@/hooks/queries', () => ({
  useStoreSettings: () => ({ data: { currency: 'USD', taxRateBps: 0 } }),
}));
it('updates a separate polite status when the order changes', () => {
  renderWithProviders(<MobileOrderBar onCharge={vi.fn()} />);
  expect(screen.getByRole('status')).toHaveTextContent('0 items');
  act(() => {
    useCartStore.getState().add(makeProduct({ priceCents: 400 }));
  });
  expect(screen.getByRole('status')).toHaveTextContent(`1 item · ${formatCurrency(400, 'USD')}`);
  expect(screen.getByRole('status')).toHaveAttribute('aria-atomic', 'true');
  expect(screen.getByRole('button', { name: 'View order: 1 item' })).toBeEnabled();
});
