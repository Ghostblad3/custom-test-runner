import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostUploadButton } from '../components/GhostUploadButton';

describe('GhostUploadButton', () => {
  it('renders its label', () => {
    render(<GhostUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
