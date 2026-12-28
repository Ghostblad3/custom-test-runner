import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactUploadButton } from '../components/CompactUploadButton';

describe('CompactUploadButton', () => {
  it('renders its label', () => {
    render(<CompactUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
