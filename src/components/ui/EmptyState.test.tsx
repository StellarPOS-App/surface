import { render, screen } from '@testing-library/react';
import EmptyState from './EmptyState';
it('names the status message and retains its guidance and action', () => {
  render(
    <EmptyState title="No customers" action={<button>Add customer</button>}>
      Add your first customer.
    </EmptyState>,
  );
  expect(screen.getByRole('status', { name: 'No customers' })).toHaveTextContent(
    'Add your first customer.',
  );
  expect(screen.getByRole('button', { name: 'Add customer' })).toBeEnabled();
});
