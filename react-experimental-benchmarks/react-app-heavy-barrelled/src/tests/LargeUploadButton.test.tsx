import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeUploadButton } from '../components/LargeUploadButton';

describe('LargeUploadButton', () => {
  it('renders its label', () => {
    render(<LargeUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
