it('evicts the least recently used formatter after twenty currency/locale pairs', async () => {
  vi.resetModules();
  const constructor = vi.spyOn(Intl, 'NumberFormat');
  try {
    const { formatCurrency } = await import('./helpers');
    const currencies = [
      'USD',
      'EUR',
      'GBP',
      'CAD',
      'AUD',
      'JPY',
      'CHF',
      'CNY',
      'SEK',
      'NOK',
      'DKK',
      'PLN',
      'CZK',
      'HUF',
      'RON',
      'BGN',
      'TRY',
      'NZD',
      'HKD',
      'SGD',
    ];
    const dollars = formatCurrency(1250, 'USD');
    for (const currency of currencies) formatCurrency(1250, currency);
    expect(constructor).toHaveBeenCalledTimes(20);
    expect(formatCurrency(1250, 'USD')).toBe(dollars);
    formatCurrency(1250, 'INR');
    expect(formatCurrency(1250, 'USD')).toBe(dollars);
    expect(constructor).toHaveBeenCalledTimes(21);
    formatCurrency(1250, 'EUR');
    expect(constructor).toHaveBeenCalledTimes(22);
  } finally {
    constructor.mockRestore();
  }
});
