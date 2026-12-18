import { useThemeStore, systemTheme } from './themeStore';

/** Fire a synthetic matchMedia change event with the given dark-mode value. */
function fireSystemThemeChange(prefersDark: boolean) {
  const listener = (window.matchMedia as ReturnType<typeof vi.fn>).mock.results[0]?.value
    ?._listeners?.[0];
  if (listener) listener({ matches: prefersDark } as MediaQueryListEvent);
}

describe('theme', () => {
  beforeEach(() => {
    // Minimal matchMedia stub that captures the change listener.
    const listeners: ((e: MediaQueryListEvent) => void)[] = [];
    const mql = {
      matches: false,
      addEventListener: (_: string, fn: (e: MediaQueryListEvent) => void) => listeners.push(fn),
      _listeners: listeners,
    };
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue(mql));

    // Ensure the meta tag exists in jsdom.
    if (!document.querySelector('meta[name="theme-color"]')) {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      document.head.appendChild(meta);
    }
  });

  afterEach(() => {
    useThemeStore.setState({ theme: 'light', followSystem: true });
    vi.unstubAllGlobals();
  });

  it('applies the theme to <html> and persists an explicit choice', () => {
    useThemeStore.getState().setTheme('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(useThemeStore.getState().followSystem).toBe(false);
    expect(JSON.parse(localStorage.getItem('stellarpos.theme')!).state.theme).toBe('dark');
  });

  it('toggles between day and night shift', () => {
    useThemeStore.getState().setTheme('light');
    useThemeStore.getState().toggle();
    expect(useThemeStore.getState().theme).toBe('dark');
    useThemeStore.getState().toggle();
    expect(useThemeStore.getState().theme).toBe('light');
  });

  it('updates meta theme-color when OS switches to dark while followSystem is true (#368)', () => {
    useThemeStore.setState({ theme: 'light', followSystem: true });
    fireSystemThemeChange(true);
    expect(useThemeStore.getState().theme).toBe('dark');
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#1B1916',
    );
  });

  it('updates meta theme-color when OS switches to light while followSystem is true (#368)', () => {
    useThemeStore.setState({ theme: 'dark', followSystem: true });
    fireSystemThemeChange(false);
    expect(useThemeStore.getState().theme).toBe('light');
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#F5F0E6',
    );
  });

  it('ignores OS changes when the user has set an explicit theme (#368)', () => {
    useThemeStore.setState({ theme: 'light', followSystem: false });
    fireSystemThemeChange(true);
    expect(useThemeStore.getState().theme).toBe('light');
  });
});
