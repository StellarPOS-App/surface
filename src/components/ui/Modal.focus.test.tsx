import { fireEvent, render, screen } from '@testing-library/react';
import Modal from './Modal';
it('cycles Tab and Shift+Tab within the dialog and skips disabled controls', () => {
  render(
    <>
      <button>Outside</button>
      <Modal open onClose={vi.fn()} title="Review" footer={<button>Confirm</button>}>
        <input aria-label="Name" />
        <button disabled>Unavailable</button>
      </Modal>
    </>,
  );
  const first = screen.getByRole('button', { name: 'Close' });
  const last = screen.getByRole('button', { name: 'Confirm' });
  last.focus();
  fireEvent.keyDown(document, { key: 'Tab' });
  expect(first).toHaveFocus();
  fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
  expect(last).toHaveFocus();
  screen.getByRole('button', { name: 'Outside' }).focus();
  fireEvent.keyDown(document, { key: 'Tab' });
  expect(first).toHaveFocus();
});
it('keeps focus on a locked dialog with no interactive controls', () => {
  render(
    <Modal open locked onClose={vi.fn()} title="Processing">
      Please wait
    </Modal>,
  );
  fireEvent.keyDown(document, { key: 'Tab' });
  expect(screen.getByRole('dialog')).toHaveFocus();
});
