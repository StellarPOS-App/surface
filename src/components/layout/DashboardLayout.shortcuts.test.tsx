import { fireEvent, screen } from '@testing-library/react';
import { useLocation } from 'react-router-dom';
import { renderWithProviders } from '@/test/utils';
import DashboardLayout from './DashboardLayout';
vi.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({ user: null, logout: vi.fn(), can: () => true, role: 'owner' }),
}));
vi.mock('@/hooks/useRealtime', () => ({ useRealtime: () => 'live' }));
vi.mock('@/hooks/queries', () => ({ useStoreSettings: () => ({ data: undefined }) }));
vi.mock('./SessionTimeout', () => ({ default: () => null }));
function Location() {
  return <output aria-label="Route">{useLocation().pathname}</output>;
}
it.each(['combobox', 'searchbox', 'listbox'])('does not navigate while a %s has focus', (role) => {
  renderWithProviders(
    <DashboardLayout>
      <div role={role} tabIndex={0}>
        Editor
      </div>
      <Location />
    </DashboardLayout>,
    { route: '/pos' },
  );
  fireEvent.keyDown(screen.getByRole(role), { key: '2' });
  expect(screen.getByRole('status', { name: 'Route' })).toHaveTextContent('/pos');
  fireEvent.keyDown(document.body, { key: '2' });
  expect(screen.getByRole('status', { name: 'Route' })).toHaveTextContent('/transactions');
});
it('ignores editable descendants', () => {
  renderWithProviders(
    <DashboardLayout>
      <div contentEditable suppressContentEditableWarning>
        <span>Editable</span>
      </div>
      <Location />
    </DashboardLayout>,
    { route: '/pos' },
  );
  fireEvent.keyDown(screen.getByText('Editable'), { key: '2' });
  expect(screen.getByRole('status', { name: 'Route' })).toHaveTextContent('/pos');
});
