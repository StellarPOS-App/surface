import { quickTenders } from './pos';
it('offers nearby coins for balances below one currency unit', () => {
  expect(quickTenders(50)).toEqual([50, 100, 200, 500]);
  expect(quickTenders(1)).toEqual([1, 50, 100, 200]);
  expect(quickTenders(99)).toEqual([99, 100, 200, 500]);
});
it('preserves the existing note suggestions for larger balances', () => {
  expect(quickTenders(1250)).toEqual([1250, 1300, 1500, 2000]);
  expect(quickTenders(2000)).toEqual([2000, 5000, 10000]);
});
