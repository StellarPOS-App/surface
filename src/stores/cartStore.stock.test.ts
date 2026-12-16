import { useCartStore } from './cartStore';
import { makeProduct } from '@/test/utils';
it.each([0, -1, NaN, Infinity, -Infinity, undefined])(
  'rejects stock %s without modifying the cart',
  (stock) => {
    const cart = useCartStore.getState();
    expect(cart.add(makeProduct({ stock: stock as number }))).toBe(false);
    expect(useCartStore.getState().lines).toEqual([]);
  },
);
it('accepts valid stock and still prevents exceeding it', () => {
  const product = makeProduct({ stock: 2 });
  expect(useCartStore.getState().add(product, 2)).toBe(true);
  expect(useCartStore.getState().add(product)).toBe(false);
  expect(useCartStore.getState().lines[0].quantity).toBe(2);
});
