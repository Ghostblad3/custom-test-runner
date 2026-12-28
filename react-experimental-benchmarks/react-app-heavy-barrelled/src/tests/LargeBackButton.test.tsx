import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeBackButton } from '../components/LargeBackButton';

describe('LargeBackButton', () => {
  it('renders its label', () => {
    render(<LargeBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
