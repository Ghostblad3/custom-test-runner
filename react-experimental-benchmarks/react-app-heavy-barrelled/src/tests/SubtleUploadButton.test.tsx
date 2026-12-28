import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleUploadButton } from '../components/SubtleUploadButton';

describe('SubtleUploadButton', () => {
  it('renders its label', () => {
    render(<SubtleUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
