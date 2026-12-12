import type { ReactNode } from 'react';
import { cn } from '@/utils/helpers';

export default function Kbd({
  children,
  hideOnTouch = true,
}: {
  children: ReactNode;
  hideOnTouch?: boolean;
}) {
  return (
    <kbd
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded border border-ink-line bg-paper px-1 font-mono text-[10px] font-medium text-ink-3',
        hideOnTouch && 'kbd-hide-on-touch',
      )}
    >
      {children}
    </kbd>
  );
}
