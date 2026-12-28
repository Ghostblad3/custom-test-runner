import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactNextButton } from '../components/CompactNextButton';

describe('CompactNextButton', () => {
  it('renders its label', () => {
    render(<CompactNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
