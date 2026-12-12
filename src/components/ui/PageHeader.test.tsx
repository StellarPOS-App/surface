import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLocation } from 'react-router-dom';
import { renderWithProviders } from '@/test/utils';
import PageHeader from './PageHeader';
function Location() {
  return <output>{useLocation().pathname}</output>;
}
it('links parents and identifies the current page without making it a link', async () => {
  renderWithProviders(
    <>
      <PageHeader
        eyebrow="Orders"
        title="Receipt"
        breadcrumbs={[{ label: 'Transactions', to: '/transactions' }, { label: 'Receipt' }]}
      />
      <Location />
    </>,
  );
  expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  expect(screen.getByText('Receipt', { selector: '[aria-current="page"]' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('link', { name: 'Transactions' }));
  expect(screen.getByRole('status')).toHaveTextContent('/transactions');
});
it('does not add an empty navigation landmark', () => {
  renderWithProviders(<PageHeader eyebrow="Orders" title="Receipt" />);
  expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
});
