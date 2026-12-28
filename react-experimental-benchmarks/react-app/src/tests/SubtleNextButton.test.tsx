import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleNextButton } from '../components/SubtleNextButton';

describe('SubtleNextButton', () => {
  it('renders its label', () => {
    render(<SubtleNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
