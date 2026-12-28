import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingUploadButton } from '../components/FloatingUploadButton';

describe('FloatingUploadButton', () => {
  it('renders its label', () => {
    render(<FloatingUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
