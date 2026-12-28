import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleSaveButton } from '../components/SubtleSaveButton';

describe('SubtleSaveButton', () => {
  it('renders its label', () => {
    render(<SubtleSaveButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleSaveButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleSaveButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
