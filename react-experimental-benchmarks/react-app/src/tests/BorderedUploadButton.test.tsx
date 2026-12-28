import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedUploadButton } from '../components/BorderedUploadButton';

describe('BorderedUploadButton', () => {
  it('renders its label', () => {
    render(<BorderedUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
