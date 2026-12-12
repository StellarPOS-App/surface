import { useStoreSettings } from '@/hooks/queries';
import { formatCurrency } from '@/utils/helpers';

/** Formats cents in the store currency, with an optional per-call override. */
export function useFormatMoney() {
  const currency = useStoreSettings().data?.currency ?? 'USD';
  return (cents: number, overrideCurrency = currency) => formatCurrency(cents, overrideCurrency);
}
