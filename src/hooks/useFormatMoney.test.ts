import { renderHook } from '@testing-library/react';
import { useFormatMoney } from './useFormatMoney';
import { formatCurrency } from '@/utils/helpers';
vi.mock('@/hooks/queries', () => ({ useStoreSettings: () => ({ data: { currency: 'EUR' } }) }));
it('uses the store currency unless a call overrides it', () => {
  const { result } = renderHook(() => useFormatMoney());
  expect(result.current(1234)).toBe(formatCurrency(1234, 'EUR'));
  expect(result.current(1234, 'GBP')).toBe(formatCurrency(1234, 'GBP'));
  expect(result.current(1234)).toBe(formatCurrency(1234, 'EUR'));
});
