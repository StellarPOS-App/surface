import { render, screen } from '@testing-library/react';
import { useLanguageStore } from '@/i18n';
import LoadingSpinner from './LoadingSpinner';
afterEach(() => useLanguageStore.getState().setLanguage('en'));
it.each([
  ['fr', 'Chargement'],
  ['es', 'Cargando'],
] as const)('announces loading in %s', (language, label) => {
  useLanguageStore.getState().setLanguage(language);
  const { rerender } = render(<LoadingSpinner />);
  expect(screen.getByRole('status', { name: label })).toBeInTheDocument();
  rerender(<LoadingSpinner label="Loading receipt" />);
  expect(screen.getByRole('status', { name: 'Loading receipt' })).toBeInTheDocument();
});
