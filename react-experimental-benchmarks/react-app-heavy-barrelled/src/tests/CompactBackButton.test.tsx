import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactBackButton } from '../components/CompactBackButton';

describe('CompactBackButton', () => {
  it('renders its label', () => {
    render(<CompactBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
