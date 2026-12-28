import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftUploadButton } from '../components/SoftUploadButton';

describe('SoftUploadButton', () => {
  it('renders its label', () => {
    render(<SoftUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
