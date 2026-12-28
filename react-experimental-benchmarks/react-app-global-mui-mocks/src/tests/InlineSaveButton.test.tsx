import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineSaveButton } from '../components/InlineSaveButton';

describe('InlineSaveButton', () => {
  it('renders its label', () => {
    render(<InlineSaveButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineSaveButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineSaveButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
