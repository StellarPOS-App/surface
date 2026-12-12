import { render, screen } from '@testing-library/react';
import { Input, Select, Textarea } from './Field';
it.each([Input, Textarea, Select])(
  'associates visible hints and preserves caller descriptions',
  (Control) => {
    const { rerender } = render(
      <>
        <p id="external">Extra context</p>
        <Control label="Name" hint="Use your full name" aria-describedby="external" />
      </>,
    );
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription(
      'Extra context Use your full name',
    );
    rerender(<Control label="Name" hint="Hidden hint" error="Name is required" />);
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('Name is required');
    expect(screen.queryByText('Hidden hint')).not.toBeInTheDocument();
  },
);
