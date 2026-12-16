import { render, screen } from '@testing-library/react';
import Money from './Money';
import { formatCurrency } from '@/utils/helpers';
vi.mock('@/hooks/queries', () => ({ useStoreSettings: () => ({ data: { currency: 'USD' } }) }));
it('preserves the refund sign by default and retains an explicit unsigned opt-out', () => {
  const { rerender } = render(<Money cents={-1250} />);
  expect(screen.getByText(`-${formatCurrency(1250, 'USD')}`)).toBeInTheDocument();
  rerender(<Money cents={-1250} signed={false} />);
  expect(screen.getByText(formatCurrency(1250, 'USD'))).toBeInTheDocument();
  rerender(<Money cents={0} />);
  expect(screen.getByText(formatCurrency(0, 'USD'))).toBeInTheDocument();
});
