import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactSaveButton } from '../components/CompactSaveButton';

describe('CompactSaveButton', () => {
  it('renders its label', () => {
    render(<CompactSaveButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactSaveButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactSaveButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
