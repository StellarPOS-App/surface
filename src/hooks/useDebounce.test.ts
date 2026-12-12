import { act, renderHook } from '@testing-library/react';
import { useDebounce } from './useDebounce';
beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());
it('keeps trailing behavior by default and takes only the last pending value', () => {
  const { result, rerender } = renderHook(({ value }) => useDebounce(value, 250), {
    initialProps: { value: '' },
  });
  rerender({ value: 'a' });
  act(() => vi.advanceTimersByTime(100));
  rerender({ value: 'ab' });
  expect(result.current).toBe('');
  act(() => vi.advanceTimersByTime(249));
  expect(result.current).toBe('');
  act(() => vi.advanceTimersByTime(1));
  expect(result.current).toBe('ab');
});
it('updates the first change immediately, then trails the burst and leads after idle', () => {
  const { result, rerender } = renderHook(({ value }) => useDebounce(value, 250, true), {
    initialProps: { value: '' },
  });
  rerender({ value: 'a' });
  expect(result.current).toBe('a');
  rerender({ value: 'ab' });
  expect(result.current).toBe('a');
  act(() => vi.advanceTimersByTime(250));
  expect(result.current).toBe('ab');
  rerender({ value: 'abc' });
  expect(result.current).toBe('abc');
});
it('cancels pending updates on unmount', () => {
  const { rerender, unmount } = renderHook(({ value }) => useDebounce(value, 250, true), {
    initialProps: { value: '' },
  });
  rerender({ value: 'a' });
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
