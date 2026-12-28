import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedNextButton } from '../components/StackedNextButton';

describe('StackedNextButton', () => {
  it('renders its label', () => {
    render(<StackedNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
