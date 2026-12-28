import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeSaveButton } from '../components/LargeSaveButton';

describe('LargeSaveButton', () => {
  it('renders its label', () => {
    render(<LargeSaveButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeSaveButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeSaveButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
