import { useStoreSettings } from '@/hooks/queries';
import { cn, formatCurrency } from '@/utils/helpers';

/** Store-currency amount in tabular mono figures. */
export default function Money({
  cents,
  className,
  signed = true,
}: {
  cents: number;
  className?: string;
  signed?: boolean;
}) {
  const currency = useStoreSettings().data?.currency ?? 'USD';
  const text = formatCurrency(Math.abs(cents), currency);
  return (
    <span className={cn('figures', signed && cents < 0 && 'text-signal', className)}>
      {signed && cents < 0 ? `-${text}` : text}
    </span>
  );
}
