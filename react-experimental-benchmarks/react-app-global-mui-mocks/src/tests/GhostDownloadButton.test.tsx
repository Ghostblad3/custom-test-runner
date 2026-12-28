import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostDownloadButton } from '../components/GhostDownloadButton';

describe('GhostDownloadButton', () => {
  it('renders its label', () => {
    render(<GhostDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
