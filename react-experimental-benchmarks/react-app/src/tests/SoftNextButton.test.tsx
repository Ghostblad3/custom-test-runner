import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftNextButton } from '../components/SoftNextButton';

describe('SoftNextButton', () => {
  it('renders its label', () => {
    render(<SoftNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
