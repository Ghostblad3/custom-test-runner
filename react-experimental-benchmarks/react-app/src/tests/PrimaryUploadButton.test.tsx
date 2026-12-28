import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryUploadButton } from '../components/PrimaryUploadButton';

describe('PrimaryUploadButton', () => {
  it('renders its label', () => {
    render(<PrimaryUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
