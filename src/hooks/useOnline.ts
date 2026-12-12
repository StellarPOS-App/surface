import { useEffect, useState } from 'react';

/** Tracks the browser's connection state. */
export function useOnline(): boolean {
  const [online, setOnline] = useState(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine,
  );
  useEffect(() => {
    let timer: number | undefined;
    const up = () => {
      window.clearTimeout(timer);
      timer = undefined;
      setOnline(true);
    };
    const down = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setOnline(false), 2000);
    };
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
    };
  }, []);
  return online;
}
