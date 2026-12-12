import { act, renderHook } from '@testing-library/react';
import { useOnline } from './useOnline';
beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());
const event = (name: string) =>
  act(() => {
    window.dispatchEvent(new Event(name));
  });
it('ignores a brief outage and immediately restores online status', () => {
  const { result } = renderHook(() => useOnline());
  event('offline');
  act(() => vi.advanceTimersByTime(1999));
  expect(result.current).toBe(true);
  event('online');
  act(() => vi.advanceTimersByTime(2000));
  expect(result.current).toBe(true);
  event('offline');
  act(() => vi.advanceTimersByTime(2000));
  expect(result.current).toBe(false);
  event('online');
  expect(result.current).toBe(true);
});
it('clears a pending outage timer on unmount', () => {
  const { unmount } = renderHook(() => useOnline());
  event('offline');
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
