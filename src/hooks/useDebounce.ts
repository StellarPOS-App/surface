import { useEffect, useRef, useState } from 'react';

export function useDebounce<T>(value: T, delay = 250, leading = false): T {
  const [debounced, setDebounced] = useState(value);
  const previous = useRef(value);
  const timer = useRef<number | null>(null);
  useEffect(() => {
    if (Object.is(previous.current, value) && timer.current === null) return;
    previous.current = value;
    if (leading && timer.current === null) setDebounced(value);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setDebounced(value);
    }, delay);
    return () => window.clearTimeout(timer.current ?? undefined);
  }, [value, delay, leading]);
  return debounced;
}
