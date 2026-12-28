import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleDownloadButton } from '../components/SubtleDownloadButton';

describe('SubtleDownloadButton', () => {
  it('renders its label', () => {
    render(<SubtleDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
