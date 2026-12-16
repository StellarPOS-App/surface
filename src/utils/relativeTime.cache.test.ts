it('reuses one formatter while retaining relative-time output', async () => {
  vi.resetModules();
  const constructor = vi.spyOn(Intl, 'RelativeTimeFormat');
  try {
    const { relativeTime } = await import('./helpers');
    const now = Date.parse('2026-12-11T12:00:00Z');
    expect(relativeTime('2026-12-11T11:59:00Z', now)).toBe('1 minute ago');
    expect(relativeTime('2026-12-11T13:00:00Z', now)).toBe('in 1 hour');
    expect(constructor).toHaveBeenCalledTimes(1);
  } finally {
    constructor.mockRestore();
  }
});
