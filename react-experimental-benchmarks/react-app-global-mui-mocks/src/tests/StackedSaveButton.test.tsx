import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedSaveButton } from '../components/StackedSaveButton';

describe('StackedSaveButton', () => {
  it('renders its label', () => {
    render(<StackedSaveButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedSaveButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedSaveButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
