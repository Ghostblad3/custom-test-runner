import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedDownloadButton } from '../components/BorderedDownloadButton';

describe('BorderedDownloadButton', () => {
  it('renders its label', () => {
    render(<BorderedDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
